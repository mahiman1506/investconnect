import { auth } from "@/lib/firebase/firebase";
import { sendEmailVerification, sendPasswordResetEmail as firebaseSendPasswordReset } from "firebase/auth";

export async function sendVerificationEmail(user) {
  try {
    if (!user) {
      throw new Error("User object is required");
    }

    await sendEmailVerification(user, {
      url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/verify-email`,
    });

    return { success: true, message: "Verification email sent successfully" };
  } catch (error) {
    console.error("Firebase email error:", error);
    throw error;
  }
}

export async function sendPasswordResetEmail(email) {
  try {
    if (!email) {
      throw new Error("Email is required");
    }

    await firebaseSendPasswordReset(auth, email, {
      url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/reset-password`,
    });

    return { success: true, message: "Password reset email sent successfully" };
  } catch (error) {
    console.error("Firebase email error:", error);
    throw error;
  }
}
