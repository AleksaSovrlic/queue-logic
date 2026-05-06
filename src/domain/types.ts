export type RequestType =
  | 'urgent_support'
  | 'reschedule'
  | 'admin_question'
  | 'follow_up'
  | 'missing_document'
  | 'technical_issue';

export type RequestStatus =
  | 'new'
  | 'triaged'
  | 'assigned'
  | 'waiting_for_info'
  | 'resolved';

export type Urgency = 'low' | 'normal' | 'high' | 'urgent';
export type RiskLevel = 'low' | 'moderate' | 'high';
export type OperationalCapacity = 'available' | 'tight' | 'overloaded';
export type PriorityLevel = 'low' | 'medium' | 'high' | 'critical';

export interface DuplicateSignal {
  hasSignal: boolean;
  confidence: 'weak' | 'moderate' | 'strong';
  relatedRequestIds?: string[];
}

export interface CareRequest {
  id: string;
  title: string;
  type: RequestType;
  status: RequestStatus;
  urgency: Urgency;
  risk: RiskLevel;
  createdAt: string;
  missingInformation: string[];
  duplicateSignal?: DuplicateSignal;
  operationalCapacity: OperationalCapacity;
  summary: string;
}

export interface PriorityReason {
  code:
    | 'type_weight'
    | 'urgency'
    | 'risk'
    | 'age'
    | 'missing_information'
    | 'duplicate_signal'
    | 'capacity'
    | 'status'
    | 'data_quality';
  label: string;
  detail: string;
  impact: number;
}

export interface PriorityResult {
  requestId: string;
  score: number;
  level: PriorityLevel;
  reasons: PriorityReason[];
  recommendedAction: string;
}

export interface ScoredRequest {
  request: CareRequest;
  priority: PriorityResult;
}

export const REQUEST_TYPE_LABELS: Record<RequestType, string> = {
  urgent_support: 'Urgent support',
  reschedule: 'Reschedule',
  admin_question: 'Admin question',
  follow_up: 'Follow-up',
  missing_document: 'Missing document',
  technical_issue: 'Technical issue'
};

export const STATUS_LABELS: Record<RequestStatus, string> = {
  new: 'New',
  triaged: 'Triaged',
  assigned: 'Assigned',
  waiting_for_info: 'Waiting for info',
  resolved: 'Resolved'
};
