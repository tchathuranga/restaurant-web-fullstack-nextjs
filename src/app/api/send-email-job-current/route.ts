import { NextRequest, NextResponse } from 'next/server';
import { formText, sendNotificationEmail } from '@/server/mailer';

// Application for a specific advertised vacancy
export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const name = formText(formData, 'name');
  const jobTitle = formText(formData, 'jobTitle');
  const resume = formData.get('resume');

  if (!(resume instanceof File)) {
    return NextResponse.json({ error: 'Resume file is required' }, { status: 400 });
  }

  return sendNotificationEmail({
    kind: 'application',
    subject: `New Job Application: ${jobTitle} - ${name}`,
    heading: 'New Job Application',
    fields: [
      ['Job Position', jobTitle],
      ['Applicant Name', name],
      ['Email', formText(formData, 'email')],
      ['Phone', formText(formData, 'phone')],
    ],
    note: "The applicant's resume is attached to this email.",
    attachment: resume,
  });
}
