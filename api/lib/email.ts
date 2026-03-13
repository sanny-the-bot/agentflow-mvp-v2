import nodemailer from 'nodemailer';

interface EmailParams {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

export async function sendEmailReply(params: EmailParams): Promise<void> {
  // In production, configure SMTP or use a service like SendGrid/Resend
  // For MVP, we'll use environment variables or console log for testing
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_FROM || 'noreply@agentflow.app',
    to: params.to,
    subject: params.subject,
    text: params.text,
    html: params.html || params.text.replace(/\n/g, '<br>'),
  };

  // In development/test mode, just log the email
  if (process.env.NODE_ENV !== 'production') {
    console.log('[EMAIL]', JSON.stringify(mailOptions, null, 2));
    return;
  }

  await transporter.sendMail(mailOptions);
}
