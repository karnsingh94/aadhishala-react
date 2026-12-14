import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  host: process.env.ZOHO_SMTP_HOST || 'smtp.zoho.in',
  port: Number(process.env.ZOHO_SMTP_PORT || 465),
  secure: true,
  auth: {
    user: process.env.ZOHO_MAIL,
    pass: process.env.ZOHO_APP_PASSWORD,
  },
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'aadishala-mailer' });
});

app.post('/api/book-demo', async (req, res) => {
  const { schoolName, yourName, mobile, email, requirement, message } = req.body || {};

  if (!schoolName || !yourName || !mobile || !email || !requirement) {
    return res.status(400).json({
      ok: false,
      error: 'Please fill in all required fields.',
    });
  }

  if (!process.env.ZOHO_MAIL || !process.env.ZOHO_APP_PASSWORD) {
    return res.status(500).json({
      ok: false,
      error: 'Mail server credentials (ZOHO_MAIL / ZOHO_APP_PASSWORD) are not configured in .env.',
    });
  }

  try {
    const recipient = process.env.INQUIRY_TO || process.env.ZOHO_MAIL;

    await transporter.sendMail({
      from: `"AADISHALA Website" <${process.env.ZOHO_MAIL}>`,
      to: recipient,
      replyTo: email,
      subject: `New Demo Inquiry: ${schoolName} (${requirement})`,
      text: [
        `New Book Demo / Contact Inquiry from Aadishala Website`,
        `----------------------------------------------------`,
        `School / Institution: ${schoolName}`,
        `Contact Person:       ${yourName}`,
        `Mobile Number:        ${mobile}`,
        `Email Address:        ${email}`,
        `Requirement:          ${requirement}`,
        `Message:              ${message || 'N/A'}`,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
          <div style="background: #1B3168; color: #ffffff; padding: 18px 24px;">
            <h2 style="margin: 0; font-size: 18px;">New Demo Inquiry — AADISHALA</h2>
          </div>
          <div style="padding: 22px 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
            <p><strong>School / Institution:</strong> ${schoolName}</p>
            <p><strong>Your Name:</strong> ${yourName}</p>
            <p><strong>Mobile Number:</strong> ${mobile}</p>
            <p><strong>Email Address:</strong> ${email}</p>
            <p><strong>Requirement:</strong> ${requirement}</p>
            <p><strong>Message:</strong><br/>${(message || 'N/A').replace(/\n/g, '<br/>')}</p>
          </div>
        </div>
      `,
    });

    return res.json({ ok: true, message: 'Inquiry sent successfully.' });
  } catch (err) {
    console.error('Nodemailer error:', err);
    return res.status(500).json({
      ok: false,
      error:
        err?.response ||
        err?.message ||
        'Failed to send inquiry email. Please verify your Zoho Mail credentials.',
    });
  }
});

app.use((err, _req, res, _next) => {
  console.error('Server error:', err);
  res.status(500).json({ ok: false, error: err?.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Aadishala mail server running on http://localhost:${PORT}`);
});
