// Vercel serverless function: POST /api/contact
// Sends the contact form message through Resend. The API key stays server-side.

const isEmail = (v) => typeof v === 'string' && /^\S+@\S+\.\S+$/.test(v);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name = '', email = '', message = '' } = req.body || {};
  if (name.trim().length < 2 || !isEmail(email) || message.trim().length < 10 || message.length > 5000) {
    return res.status(400).json({ error: 'Invalid form data.' });
  }

  if (!process.env.RESEND_API_KEY) {
    return res.status(500).json({ error: 'Email service is not configured yet.' });
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev',
        to: [process.env.CONTACT_TO_EMAIL || 'madinenimanisankar98@gmail.com'],
        reply_to: email,
        subject: `Portfolio message from ${name.slice(0, 100)}`,
        text: `From: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });
    if (!r.ok) return res.status(502).json({ error: 'Could not send message. Please try again later.' });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Could not send message. Please try again later.' });
  }
}
