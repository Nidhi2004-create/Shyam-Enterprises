import nodemailer from "nodemailer";

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function sendOwnerNotification({ subject, text }) {
  const ownerEmail = process.env.OWNER_EMAIL;
  if (!ownerEmail) return;

  const transporter = createTransporter();
  if (!transporter) {
    console.log(`Notification (${subject}): ${text}`);
    return;
  }

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: ownerEmail,
    subject,
    text,
  });
}
