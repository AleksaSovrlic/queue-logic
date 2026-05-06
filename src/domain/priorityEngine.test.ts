import { describe, expect, it } from 'vitest';
import { calculatePriority, scoreRequests } from './priorityEngine';
import type { CareRequest } from './types';

const NOW = new Date('2026-05-06T12:00:00.000Z');

const baseRequest: CareRequest = {
  id: 'REQ-001',
  title: 'Synthetic queue request',
  type: 'admin_question',
  status: 'new',
  urgency: 'normal',
  risk: 'low',
  createdAt: '2026-05-06T08:00:00.000Z',
  missingInformation: [],
  operationalCapacity: 'available',
  summary: 'Synthetic mock request used only for tests.'
};

function makeRequest(overrides: Partial<CareRequest>): CareRequest {
  return {
    ...baseRequest,
    ...overrides
  };
}

describe('calculatePriority', () => {
  it('marks high-risk urgent support as critical', () => {
    const result = calculatePriority(
      makeRequest({
        type: 'urgent_support',
        urgency: 'urgent',
        risk: 'high'
      }),
      NOW
    );

    expect(result.level).toBe('critical');
    expect(result.score).toBeGreaterThanOrEqual(80);
  });

  it('keeps a low-risk admin request below high priority', () => {
    const result = calculatePriority(
      makeRequest({
        type: 'admin_question',
        urgency: 'low',
        risk: 'low',
        status: 'triaged'
      }),
      NOW
    );

    expect(['low', 'medium']).toContain(result.level);
    expect(result.score).toBeLessThan(55);
  });

  it('escalates old unresolved requests through the age signal', () => {
    const fresh = calculatePriority(makeRequest({ createdAt: '2026-05-06T08:00:00.000Z' }), NOW);
    const old = calculatePriority(makeRequest({ createdAt: '2026-04-18T08:00:00.000Z' }), NOW);

    expect(old.score).toBeGreaterThan(fresh.score);
    expect(old.reasons).toEqual(
      expect.arrayContaining([expect.objectContaining({ code: 'age', impact: 20 })])
    );
  });

  it('adds a clarification recommendation when information is missing', () => {
    const result = calculatePriority(
      makeRequest({
        missingInformation: ['preferred contact window', 'requested item details']
      }),
      NOW
    );

    expect(result.reasons.some((reason) => reason.code === 'missing_information')).toBe(true);
    expect(result.recommendedAction).toMatch(/missing details/i);
  });

  it('adds a human-review reason for duplicate signals', () => {
    const result = calculatePriority(
      makeRequest({
        duplicateSignal: {
          hasSignal: true,
          confidence: 'strong',
          relatedRequestIds: ['REQ-002']
        }
      }),
      NOW
    );

    expect(result.reasons).toEqual(
      expect.arrayContaining([expect.objectContaining({ code: 'duplicate_signal' })])
    );
    expect(result.recommendedAction).toMatch(/review before merging/i);
  });

  it('changes the recommended action when high-priority work lands during overload', () => {
    const result = calculatePriority(
      makeRequest({
        type: 'technical_issue',
        urgency: 'high',
        risk: 'moderate',
        operationalCapacity: 'overloaded'
      }),
      NOW
    );

    expect(result.level).toBe('high');
    expect(result.recommendedAction).toMatch(/assign an owner today/i);
  });

  it('ranks a high-urgency technical issue as high priority', () => {
    const result = calculatePriority(
      makeRequest({
        type: 'technical_issue',
        urgency: 'high',
        risk: 'moderate'
      }),
      NOW
    );

    expect(result.level).toBe('high');
  });

  it('prevents resolved requests from remaining top priority', () => {
    const result = calculatePriority(
      makeRequest({
        type: 'urgent_support',
        status: 'resolved',
        urgency: 'urgent',
        risk: 'high',
        createdAt: '2026-04-15T08:00:00.000Z'
      }),
      NOW
    );

    expect(result.level).toBe('low');
    expect(result.score).toBeLessThan(30);
    expect(result.recommendedAction).toMatch(/resolved/i);
  });

  it('is deterministic for the same input and timestamp', () => {
    const request = makeRequest({
      type: 'missing_document',
      urgency: 'normal',
      risk: 'moderate',
      createdAt: '2026-04-29T08:00:00.000Z'
    });

    expect(calculatePriority(request, NOW)).toEqual(calculatePriority(request, NOW));
  });

  it('handles invalid createdAt safely', () => {
    const result = calculatePriority(makeRequest({ createdAt: 'not-a-date' }), NOW);

    expect(result.score).toBeGreaterThanOrEqual(0);
    expect(result.score).toBeLessThanOrEqual(100);
    expect(result.reasons).toEqual(
      expect.arrayContaining([expect.objectContaining({ code: 'data_quality' })])
    );
  });

  it('clamps extreme scores to 100', () => {
    const result = calculatePriority(
      makeRequest({
        type: 'urgent_support',
        urgency: 'urgent',
        risk: 'high',
        createdAt: '2026-04-01T08:00:00.000Z',
        missingInformation: ['destination team'],
        duplicateSignal: { hasSignal: true, confidence: 'strong' },
        operationalCapacity: 'overloaded'
      }),
      NOW
    );

    expect(result.score).toBe(100);
  });
});

describe('scoreRequests', () => {
  it('orders requests by descending score and uses createdAt as a tie-breaker', () => {
    const requests = [
      makeRequest({ id: 'LOW', type: 'admin_question', urgency: 'low', risk: 'low' }),
      makeRequest({ id: 'HIGH', type: 'urgent_support', urgency: 'urgent', risk: 'high' })
    ];

    const scored = scoreRequests(requests, NOW);

    expect(scored[0].request.id).toBe('HIGH');
    expect(scored[1].request.id).toBe('LOW');
  });
});
