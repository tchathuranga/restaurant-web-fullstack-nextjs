import { NextRequest, NextResponse } from 'next/server';
import { formText, sendNotificationEmail } from '@/server/mailer';

// Speculative application with no specific vacancy, kept for future openings
export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const name = formText(formData, 'name');
  const resume = formData.get('resume');

  if (!(resume instanceof File)) {
    return NextResponse.json({ error: 'Resume file is required' }, { status: 400 });
  }

  return sendNotificationEmail({
    kind: 'application',
    subject: `New Job Application to the Sri Vihar talent pool - ${name}`,
    heading: 'New Job Application to the Sri Vihar talent pool',
    headingColor: '#f52738ff',
    fields: [
      ['Applicant Name', name],
      ['Email', formText(formData, 'email')],
      ['Phone', formText(formData, 'phone')],
    ],
    note: "The applicant's resume is attached to this email.",
    attachment: resume,
  });
}
