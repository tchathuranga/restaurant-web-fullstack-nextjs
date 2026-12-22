import { NextRequest, NextResponse } from 'next/server';
import { errorMessage } from '@/server/http';
import { prisma } from '@/server/prisma';
import { deliverNotificationEmail } from '@/server/mailer';
import {
  FEEDBACK_FOCUS_AREAS,
  FEEDBACK_LIMITS,
  FEEDBACK_TYPES,
  FeedbackSubmission,
} from '@/constants/feedback';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DAY_MS = 24 * 60 * 60 * 1000;

type Valid = Omit<FeedbackSubmission, 'visitDate' | 'website'> & { visitDate: Date | null };

// Trims and checks a submission; returns the first problem in words a guest understands
function validate(body: unknown): { value: Valid } | { error: string } {
  const fields = (typeof body === 'object' && body !== null ? body : {}) as Record<string, unknown>;
  const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

  const type = text(fields.type);
  const focusArea = text(fields.focusArea);
  const branch = text(fields.branch);
  const message = text(fields.message);
  const name = text(fields.name);
  const email = text(fields.email);
  const phone = text(fields.phone);
  const visitDateText = text(fields.visitDate);
  const rating = fields.rating === null || fields.rating === undefined || fields.rating === '' ? null : Number(fields.rating);

  if (!(FEEDBACK_TYPES as readonly string[]).includes(type)) return { error: 'Please choose Compliment or Complaint' };
  if (!(FEEDBACK_FOCUS_AREAS as readonly string[]).includes(focusArea)) return { error: 'Please choose Food or Service' };
  if (!branch) return { error: 'Please choose a branch or location' };
  if (!message) return { error: 'Please tell us about your experience' };
  if (!name) return { error: 'Please enter your name' };
  if (!EMAIL.test(email)) return { error: 'Please enter a valid email address' };

  for (const [key, value] of Object.entries({ branch, message, name, email, phone })) {
    if (value.length > FEEDBACK_LIMITS[key as keyof typeof FEEDBACK_LIMITS]) {
      return { error: `The ${key} is too long` };
    }
  }

  if (rating !== null && !(Number.isInteger(rating) && rating >= 1 && rating <= 5)) {
    return { error: 'Rating must be between 1 and 5 stars' };
  }

  let visitDate: Date | null = null;
  if (visitDateText) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(visitDateText)) return { error: 'Please enter a valid date' };
    visitDate = new Date(`${visitDateText}T00:00:00Z`);
    // A day of leeway for guests whose "today" is ahead of the server's
    if (Number.isNaN(visitDate.getTime()) || visitDate.getTime() > Date.now() + DAY_MS) {
      return { error: 'The date of your visit cannot be in the future' };
    }
  }

  return {
    value: {
      type,
      focusArea,
      branch,
      visitDate,
      rating,
      message,
      name,
      email,
      phone,
      wantsFollowUp: fields.wantsFollowUp === true,
    },
  };
}

// POST a guest's feedback: saved for the dashboard, then emailed to the restaurant's inbox
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }

  if (typeof body?.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ success: true }, { status: 201 });
  }

  const result = validate(body);
  if ('error' in result) {
    return NextResponse.json({ success: false, error: result.error }, { status: 400 });
  }
  const feedback = result.value;

  try {
    await prisma.feedback.create({ data: feedback });
  } catch (error) {
    console.error('[Feedback] Failed to save:', errorMessage(error, 'unknown error'));
    return NextResponse.json(
      { success: false, error: 'We could not send your feedback. Please try again later.' },
      { status: 500 }
    );
  }

  // The feedback is already saved, so a failed email is only logged
  await deliverNotificationEmail({
    kind: 'feedback',
    subject: `${feedback.type} (${feedback.focusArea}) - ${feedback.branch} - ${feedback.name}`,
    heading: `New ${feedback.type.toLowerCase()} from the website`,
    headingColor: feedback.type === 'Complaint' ? '#b91c1c' : '#0f5c5b',
    fields: [
      ['Feedback type', feedback.type],
      ['Focus area', feedback.focusArea],
      ['Branch / location', feedback.branch],
      ['Date of visit / order', feedback.visitDate ? feedback.visitDate.toISOString().slice(0, 10) : 'Not given'],
      ['Overall rating', feedback.rating ? `${feedback.rating} / 5` : 'Not given'],
      ['Feedback', feedback.message],
      ['Name', feedback.name],
      ['Email', feedback.email],
      ['Phone', feedback.phone || 'Not given'],
      ['Wants a follow-up', feedback.wantsFollowUp ? 'Yes' : 'No'],
    ],
    note: 'Manage this feedback in the Sri Vihar dashboard under Feedback.',
  });

  return NextResponse.json({ success: true, message: 'Thank you for your feedback' }, { status: 201 });
}
