import emailjs from "@emailjs/browser";

export interface EmailNotificationPayload {
  subject: string;
  fromName: string;
  email: string;
  fields: Record<string, string | undefined>;
}

const DEFAULT_RECIPIENT =
  process.env.NEXT_PUBLIC_NOTIFICATION_EMAIL?.trim() || "info@layernlooms.com";

/**
 * Sends a notification email over HTTPS directly from the browser (works with
 * Next.js static export / Cloudflare Static Assets with zero Worker).
 *
 * Priority:
 * 1. EmailJS (if NEXT_PUBLIC_EMAILJS_SERVICE_ID, TEMPLATE_ID, and PUBLIC_KEY are set)
 * 2. FormSubmit HTTPS API (https://formsubmit.co/ajax/...) — free, no API key needed
 *    (confirm the one-time activation email sent to your inbox on the first submission).
 */
export async function sendEmailNotification(
  payload: EmailNotificationPayload
): Promise<boolean> {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

  const cleanFields: Record<string, string> = {};
  for (const [key, value] of Object.entries(payload.fields)) {
    if (value && value.trim()) {
      cleanFields[key] = value.trim();
    }
  }

  // 1. Use EmailJS if configured (already installed in package.json)
  if (serviceId && templateId && publicKey) {
    await emailjs.send(
      serviceId,
      templateId,
      {
        subject: payload.subject,
        from_name: payload.fromName,
        from_email: payload.email,
        reply_to: payload.email,
        ...cleanFields,
      },
      { publicKey }
    );
    return true;
  }

  // 2. Fallback: FormSubmit free HTTPS endpoint (no API key or Worker required)
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(DEFAULT_RECIPIENT)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: payload.subject,
      _replyto: payload.email,
      _template: "table",
      _captcha: "false",
      "From Name": payload.fromName,
      Email: payload.email,
      ...cleanFields,
    }),
  });

  if (!res.ok) {
    throw new Error(`Email service returned HTTP ${res.status}`);
  }

  const data = (await res.json()) as { success?: string | boolean; message?: string };
  const ok = data.success === true || data.success === "true";
  if (!ok) {
    throw new Error(data.message || "Email delivery failed");
  }

  return true;
}
