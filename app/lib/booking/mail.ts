import nodemailer from "nodemailer";
import { hostEmail } from "./config";

export function mailboxAddress() {
  return process.env.SMTP_USER || hostEmail();
}

export function hostingerMailConfigured() {
  return Boolean(process.env.SMTP_PASSWORD && mailboxAddress());
}

export async function sendHostingerMail(to: string, subject: string, html: string) {
  const user = mailboxAddress();
  const pass = process.env.SMTP_PASSWORD;
  if (!pass) {
    throw new Error("Hostinger mailbox password is not set.");
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transport.sendMail({
    from: `"Moiz Hassan" <${user}>`,
    to,
    replyTo: user,
    subject,
    html,
  });
}
