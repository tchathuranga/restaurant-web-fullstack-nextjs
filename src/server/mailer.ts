import { NextResponse } from 'next/server';
import { Resend } from 'resend';

interface NotificationEmail {
  subject: string;
  heading: string;
  headingColor?: string;
  // Label/value rows shown in the grey box
  fields: [label: string, value: string][];
  note?: string;
  attachment?: File | null;
  // Used in the response and logs, e.g. "message" or "application"
  kind: string;
}

// Form values end up inside HTML, so neutralise markup a visitor may have typed
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderHtml(email: NotificationEmail): string {
  const rows = email.fields
    .map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`)
    .join('');
  const note = email.note ? `<p style="margin-top: 20px; color: #666;">${escapeHtml(email.note)}</p>` : '';
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: ${email.headingColor ?? '#2749F5'};">${escapeHtml(email.heading)}</h2>
      <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px;">${rows}</div>
      ${note}
    </div>
  `;
}

export function formText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

// Sends a form submission to the restaurant's inbox and builds the JSON reply the forms expect
export async function sendNotificationEmail(email: NotificationEmail) {
  const failure = `Failed to send ${email.kind}`;
  try {
    const to = process.env.SEND_EMAIL_TO;
    if (!process.env.RESEND_API_KEY || !to) {
      console.error('[Email Error] RESEND_API_KEY or SEND_EMAIL_TO is not set');
      return NextResponse.json({ error: failure, details: 'Email is not configured' }, { status: 500 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: process.env.RESEND_FROM || 'onboarding@resend.dev',
      to,
      subject: email.subject,
      html: renderHtml(email),
      attachments: email.attachment
        ? [{ filename: email.attachment.name, content: Buffer.from(await email.attachment.arrayBuffer()) }]
        : undefined,
    });

    if (result.error) {
      console.error('[Email Error] Resend API error:', result.error);
      return NextResponse.json({ error: failure, details: result.error.message }, { status: 500 });
    }

    const sent = email.kind.charAt(0).toUpperCase() + email.kind.slice(1);
    return NextResponse.json({ success: true, message: `${sent} sent successfully`, messageId: result.data?.id });
  } catch (error) {
    const details = error instanceof Error ? error.message : String(error);
    console.error(`[Email Error] ${failure}:`, details);
    return NextResponse.json({ error: failure, details }, { status: 500 });
  }
}
