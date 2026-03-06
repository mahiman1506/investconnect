import { sendVerificationEmail } from "@/lib/email/sendgrid";

export async function POST(request) {
  try {
    const { email, verificationLink } = await request.json();

    if (!email || !verificationLink) {
      return new Response(
        JSON.stringify({ error: "Email and verification link required" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    await sendVerificationEmail(email, verificationLink);

    return new Response(
      JSON.stringify({ success: true, message: "Verification email sent" }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Email sending error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to send verification email" }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
