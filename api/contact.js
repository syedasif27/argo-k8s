const nodemailer = require('nodemailer');

module.exports = async function handler(req, res) {
  // CORS headers (in case needed)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      replyTo: `"${name}" <${email}>`,
      to: 'calltoasif27@gmail.com',
      subject: `[Portfolio] ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #5e81f4; padding: 24px 32px; border-radius: 10px 10px 0 0;">
            <h2 style="color: #fff; margin: 0; font-size: 1.3rem;">New message from your portfolio</h2>
          </div>
          <div style="background: #f9f9fb; padding: 28px 32px; border: 1px solid #e2e4f0; border-top: none; border-radius: 0 0 10px 10px;">
            <p style="margin: 0 0 12px;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 0 0 12px;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p style="margin: 0 0 12px;"><strong>Subject:</strong> ${subject}</p>
            <hr style="border: none; border-top: 1px solid #e2e4f0; margin: 18px 0;"/>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.7;">${message.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
          </div>
          <p style="font-size: 0.75rem; color: #999; text-align: center; margin-top: 16px;">
            Sent via syedasif27.online contact form
          </p>
        </div>
      `,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Mail error:', err);
    return res.status(500).json({ ok: false, error: 'Failed to send email' });
  }
};
