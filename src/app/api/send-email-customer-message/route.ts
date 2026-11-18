import { NextRequest, NextResponse } from 'next/server';
import { formText, sendNotificationEmail } from '@/server/mailer';

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const name = formText(formData, 'name');
  const email = formText(formData, 'email');
  const subject = formText(formData, 'subject');
  const message = formText(formData, 'message');

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  return sendNotificationEmail({
    kind: 'message',
    subject: `Customer message: - ${name}`,
    heading: 'New Customer Message',
    fields: [
      ['Subject', subject],
      ['Customer Name', name],
      ['Customer Email', email],
      ['Message', message],
    ],
  });
}
