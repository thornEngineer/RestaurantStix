import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
});

export const sendEmail = async (
  email: string,
  subject: string,
  html: string,
) => {
  await transporter.sendMail({
    from: process.env.SMTP_EMAIL,
    to: email,
    subject,
    html,
  });
};
