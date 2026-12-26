export interface EmailNotificationPayload {
  subject: string;
  fromName: string;
  email: string;
  fields: Record<string, string | undefined>;
}

/**
 * Sends a notification email over HTTPS using Web3Forms (free, browser-safe,
 * works with Next.js static export / Cloudflare Static Assets with zero Worker).
 *
 * Setup:
 * 1. Go to https://web3forms.com and generate a free Access Key for your email.
 * 2. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=<your-key>` in `.env` and Cloudflare
 *    Dashboard → Settings → Builds → Build variables and secrets.
 */
export async function sendEmailNotification(
  payload: EmailNotificationPayload
): Promise<boolean> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    console.warn(
      "Web3Forms access key (NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY) is not configured; skipping email notification."
    );
    return false;
  }

  const body: Record<string, string> = {
    access_key: accessKey,
    subject: payload.subject,
    from_name: payload.fromName,
    replyto: payload.email,
  };

  for (const [key, value] of Object.entries(payload.fields)) {
    if (value && value.trim()) {
      body[key] = value.trim();
    }
  }

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    keepalive: true,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Web3Forms returned HTTP ${res.status}`);
  }

  const data = (await res.json()) as { success?: boolean; message?: string };
  if (!data.success) {
    throw new Error(data.message || "Web3Forms email delivery failed");
  }

  return true;
}
