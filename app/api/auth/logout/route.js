import { auth } from "@/lib/firebase/firebase";
import { signOut } from "firebase/auth";

export async function POST(req) {
  try {
    await signOut(auth);
    return new Response(
      JSON.stringify({ message: "Logged out successfully" }),
      { status: 200 },
    );
  } catch (error) {
    console.error("Logout error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
