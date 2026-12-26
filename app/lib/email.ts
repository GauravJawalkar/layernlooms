export interface EmailNotificationPayload {
  subject: string;
  fromName: string;
  email: string;
  fields: Record<string, string | undefined>;
}

const DEFAULT_GAS_EMAIL_URL =
  "https://script.google.com/macros/s/AKfycbyR1kQG0ZCBESS3qk957_GHBazHF2AgE1ehAiud_LOpIbfrw2sR3U2rlLAiWtDeKDE51A/exec";

const RECIPIENTS = [
  "info@layernlooms.com",
  "sanketpathare8808@gmail.com",
  "jawalkarjay7@gmail.com"

];

/**
 * Sends a notification email via Google Apps Script Web App (free, instant,
 * delivers to all recipients simultaneously with zero Worker and zero spam ads).
 *
 * Uses `Content-Type: text/plain;charset=utf-8` + `mode: "no-cors"` so the
 * browser skips CORS preflight (Google Apps Script Web Apps don't respond to
 * OPTIONS requests). The Apps Script `doPost(e)` parses `e.postData.contents`
 * as JSON.
 */
export async function sendEmailNotification(
  payload: EmailNotificationPayload
): Promise<boolean> {
  const endpoint =
    process.env.NEXT_PUBLIC_GAS_EMAIL_URL?.trim() || DEFAULT_GAS_EMAIL_URL;

  if (!endpoint) {
    console.warn("Google Apps Script email URL is not configured.");
    return false;
  }

  const cleanFields: Record<string, string> = {};
  for (const [key, value] of Object.entries(payload.fields)) {
    if (value && value.trim()) {
      cleanFields[key] = value.trim();
    }
  }

  const body = {
    to: RECIPIENTS.join(","),
    subject: payload.subject,
    fromName: payload.fromName,
    email: payload.email,
    replyTo: payload.email,
    fields: cleanFields,
    ...cleanFields,
  };

  await fetch(endpoint, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(body),
  });

  return true;
}
