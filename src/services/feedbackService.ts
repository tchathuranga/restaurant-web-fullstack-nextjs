import { request } from '@/services/apiClient';
import { FeedbackSubmission } from '@/constants/feedback';

export const submitFeedback = (feedback: FeedbackSubmission) =>
  request<unknown>('/api/feedback', 'We could not send your feedback. Please try again later.', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(feedback),
  });
