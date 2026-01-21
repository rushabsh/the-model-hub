import { sendMail } from "@/app/lib/mailer";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, email, phone, message } = await req.json();

    if (!name || !email) {
      return NextResponse.json(
        { success: false, message: "Name & Email required" },
        { status: 400 }
      );
    }

    const result = await sendMail({
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: "New Contact Form Application - THE MODEL HUB",
      html: `
        <h2>New Application Received</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${message?.trim() || "N/A"}</p>
        <hr />
        <p style="font-size:12px;color:#777;">
          Submitted via Model Hub website
        </p>
      `,
    });

    if (!result.success) {
      throw new Error("Mail failed");
    }

    return NextResponse.json(
      { success: true, message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Mail Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to send email" },
      { status: 500 }
    );
  }
}
