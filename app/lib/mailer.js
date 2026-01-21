import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export const sendMail = async ({ to, subject, html, replyTo }) => {
  try {
    await transporter.sendMail({
      from: `"THE MODEL HUB" <${process.env.GMAIL_USER}>`,
      to,
      subject,
      html,
      replyTo,
    });

    return { success: true };
  } catch (error) {
    console.error("Email error:", error);
    return { success: false, error };
  }
};
