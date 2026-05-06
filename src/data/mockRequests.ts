import type { CareRequest } from '../domain/types';

export const mockRequests: CareRequest[] = [
  {
    id: 'CQ-1042',
    title: 'Same-day support request needs an owner',
    type: 'urgent_support',
    status: 'new',
    urgency: 'urgent',
    risk: 'high',
    createdAt: '2026-05-06T07:40:00.000Z',
    missingInformation: [],
    operationalCapacity: 'tight',
    summary:
      'A time-sensitive service request needs a clear owner and a short handoff note before the next queue review.'
  },
  {
    id: 'CQ-1038',
    title: 'Document request missing key details',
    type: 'missing_document',
    status: 'waiting_for_info',
    urgency: 'high',
    risk: 'moderate',
    createdAt: '2026-05-02T10:15:00.000Z',
    missingInformation: ['destination team', 'document category'],
    operationalCapacity: 'overloaded',
    summary:
      'The team needs two details before acting, but the request should stay visible because it is urgent and already several days old.'
  },
  {
    id: 'CQ-1029',
    title: 'Portal issue blocks a service update',
    type: 'technical_issue',
    status: 'assigned',
    urgency: 'high',
    risk: 'moderate',
    createdAt: '2026-04-30T13:20:00.000Z',
    missingInformation: [],
    duplicateSignal: {
      hasSignal: true,
      confidence: 'moderate',
      relatedRequestIds: ['CQ-1025']
    },
    operationalCapacity: 'tight',
    summary:
      'A technical issue already has an owner, and a possible duplicate should be reviewed before either request is closed.'
  },
  {
    id: 'CQ-1017',
    title: 'Follow-up still open after triage',
    type: 'follow_up',
    status: 'triaged',
    urgency: 'normal',
    risk: 'moderate',
    createdAt: '2026-04-20T09:00:00.000Z',
    missingInformation: [],
    operationalCapacity: 'available',
    summary:
      'This older triaged request has not moved forward, so it should be reviewed again before the next work block.'
  },
  {
    id: 'CQ-1044',
    title: 'Routine admin question about team assignment',
    type: 'admin_question',
    status: 'new',
    urgency: 'low',
    risk: 'low',
    createdAt: '2026-05-06T09:25:00.000Z',
    missingInformation: [],
    operationalCapacity: 'available',
    summary:
      'A low-risk coordination question that can be answered during a routine admin review.'
  },
  {
    id: 'CQ-1008',
    title: 'Change request waiting on confirmation',
    type: 'reschedule',
    status: 'waiting_for_info',
    urgency: 'normal',
    risk: 'low',
    createdAt: '2026-04-25T15:45:00.000Z',
    missingInformation: ['preferred time window'],
    operationalCapacity: 'overloaded',
    summary:
      'The next step is to confirm a preferred time window before the team takes action.'
  },
  {
    id: 'CQ-0999',
    title: 'Resolved technical workflow issue',
    type: 'technical_issue',
    status: 'resolved',
    urgency: 'urgent',
    risk: 'high',
    createdAt: '2026-04-19T08:30:00.000Z',
    missingInformation: [],
    operationalCapacity: 'tight',
    summary:
      'This was previously important, but it is resolved and should not compete with active work.'
  }
];
