import type {
  CareRequest,
  OperationalCapacity,
  PriorityLevel,
  PriorityReason,
  PriorityResult,
  RequestStatus,
  RequestType,
  RiskLevel,
  Urgency
} from './types';
import { REQUEST_TYPE_LABELS, STATUS_LABELS } from './types';

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const RESOLVED_SCORE_CAP = 24;
const MISSING_INFORMATION_WEIGHT = 7;
const MAX_SCORE = 100;
const MIN_SCORE = 0;

const PRIORITY_THRESHOLDS = {
  critical: 80,
  high: 55,
  medium: 30
} as const;

const TYPE_WEIGHTS: Record<RequestType, number> = {
  urgent_support: 28,
  technical_issue: 22,
  missing_document: 18,
  follow_up: 14,
  reschedule: 12,
  admin_question: 8
};

const URGENCY_WEIGHTS: Record<Urgency, number> = {
  urgent: 26,
  high: 18,
  normal: 8,
  low: 2
};

const RISK_WEIGHTS: Record<RiskLevel, number> = {
  high: 30,
  moderate: 16,
  low: 4
};

const STATUS_WEIGHTS: Record<RequestStatus, number> = {
  new: 8,
  triaged: 2,
  assigned: -4,
  waiting_for_info: -2,
  resolved: -60
};

const CAPACITY_WEIGHTS: Record<OperationalCapacity, number> = {
  available: 0,
  tight: 4,
  overloaded: 8
};

const DUPLICATE_WEIGHTS = {
  weak: 3,
  moderate: 6,
  strong: 10
} as const;

const AGE_BANDS = [
  { minimumDays: 14, impact: 20, label: '14+ days' },
  { minimumDays: 7, impact: 13, label: '7+ days' },
  { minimumDays: 3, impact: 7, label: '3+ days' }
] as const;

function clampScore(score: number): number {
  return Math.min(MAX_SCORE, Math.max(MIN_SCORE, Math.round(score)));
}

function parseAgeInDays(createdAt: string, now: Date): number {
  const created = new Date(createdAt);

  if (Number.isNaN(created.getTime())) {
    return 0;
  }

  const age = Math.floor((now.getTime() - created.getTime()) / MS_PER_DAY);
  return Math.max(0, age);
}

function getAgeImpact(ageInDays: number): number {
  return AGE_BANDS.find((band) => ageInDays >= band.minimumDays)?.impact ?? 0;
}

function getPriorityLevel(score: number): PriorityLevel {
  if (score >= PRIORITY_THRESHOLDS.critical) return 'critical';
  if (score >= PRIORITY_THRESHOLDS.high) return 'high';
  if (score >= PRIORITY_THRESHOLDS.medium) return 'medium';
  return 'low';
}

function pushReason(
  reasons: PriorityReason[],
  code: PriorityReason['code'],
  label: string,
  detail: string,
  impact: number
) {
  if (impact === 0 && code !== 'data_quality') return;
  reasons.push({ code, label, detail, impact });
}

function buildRecommendation(request: CareRequest, level: PriorityLevel): string {
  if (request.status === 'resolved') {
    return 'Leave resolved. No active queue action is needed.';
  }

  if (request.duplicateSignal?.hasSignal) {
    return 'Possible duplicate - review before merging or closing.';
  }

  if (request.missingInformation.length > 0) {
    return 'Ask for the missing details and keep an owner assigned.';
  }

  if (request.operationalCapacity === 'overloaded' && (level === 'critical' || level === 'high')) {
    return 'Overloaded capacity changes the next action: assign an owner today.';
  }

  if (level === 'critical') {
    return 'Review now and assign an owner for the next action.';
  }

  if (level === 'high') {
    return 'Assign during the current work block.';
  }

  if (level === 'medium') {
    return 'Review in normal queue order and confirm the next owner.';
  }

  return 'Batch for routine review unless new information changes the score.';
}

export function calculatePriority(request: CareRequest, now = new Date()): PriorityResult {
  const reasons: PriorityReason[] = [];
  let score = 0;

  const typeImpact = TYPE_WEIGHTS[request.type] ?? 8;
  score += typeImpact;
  pushReason(
    reasons,
    'type_weight',
    'Request type',
    `${REQUEST_TYPE_LABELS[request.type] ?? 'Request'} starts with a ${typeImpact}-point baseline.`,
    typeImpact
  );

  const urgencyImpact = URGENCY_WEIGHTS[request.urgency] ?? URGENCY_WEIGHTS.normal;
  score += urgencyImpact;
  pushReason(reasons, 'urgency', 'Urgency', `${request.urgency} urgency adds ${urgencyImpact} points.`, urgencyImpact);

  const riskImpact = RISK_WEIGHTS[request.risk] ?? RISK_WEIGHTS.moderate;
  score += riskImpact;
  pushReason(reasons, 'risk', 'Risk', `${request.risk} operational risk adds ${riskImpact} points.`, riskImpact);

  const ageInDays = parseAgeInDays(request.createdAt, now);
  const ageImpact = getAgeImpact(ageInDays);
  score += ageImpact;
  pushReason(
    reasons,
    'age',
    'Age',
    ageImpact > 0
      ? `${ageInDays} days old. Older unresolved requests should be reviewed again.`
      : 'Recent request. No age-based increase.',
    ageImpact
  );

  if (request.missingInformation.length > 0) {
    score += MISSING_INFORMATION_WEIGHT;
    pushReason(
      reasons,
      'missing_information',
      'Missing information',
      'Missing details require clarification, but the request should stay visible.',
      MISSING_INFORMATION_WEIGHT
    );
  }

  if (request.duplicateSignal?.hasSignal) {
    const duplicateImpact = DUPLICATE_WEIGHTS[request.duplicateSignal.confidence] ?? DUPLICATE_WEIGHTS.moderate;
    score += duplicateImpact;
    pushReason(
      reasons,
      'duplicate_signal',
      'Duplicate signal',
      'Possible duplicate - review before merging or closing.',
      duplicateImpact
    );
  }

  const capacityImpact = CAPACITY_WEIGHTS[request.operationalCapacity] ?? 0;
  score += capacityImpact;
  pushReason(
    reasons,
    'capacity',
    'Capacity',
    `${request.operationalCapacity} capacity affects the next action.`,
    capacityImpact
  );

  const statusImpact = STATUS_WEIGHTS[request.status] ?? 0;
  score += statusImpact;
  pushReason(reasons, 'status', 'Status', `${STATUS_LABELS[request.status] ?? 'Current'} status adjusts active priority.`, statusImpact);

  if (!request.createdAt || Number.isNaN(new Date(request.createdAt).getTime())) {
    pushReason(
      reasons,
      'data_quality',
      'Data quality',
      'Missing or invalid createdAt was treated as a recent request.',
      0
    );
  }

  const finalScore =
    request.status === 'resolved' ? Math.min(clampScore(score), RESOLVED_SCORE_CAP) : clampScore(score);
  const level = getPriorityLevel(finalScore);

  return {
    requestId: request.id,
    score: finalScore,
    level,
    reasons,
    recommendedAction: buildRecommendation(request, level)
  };
}

export function scoreRequests(requests: CareRequest[], now = new Date()): Array<{
  request: CareRequest;
  priority: PriorityResult;
}> {
  return requests
    .map((request) => ({
      request,
      priority: calculatePriority(request, now)
    }))
    .sort((a, b) => b.priority.score - a.priority.score || a.request.createdAt.localeCompare(b.request.createdAt));
}
