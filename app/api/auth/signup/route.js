import { auth, db } from "@/lib/firebase/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export async function POST(req) {
  try {
    const { email, password, name, role } = await req.json();

    if (!email || !password || !name || !role) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400 },
      );
    }

    // Create user with Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const user = userCredential.user;

    // Store user data in Firestore
    const userRef = doc(db, "user", user.uid);
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      name: name,
      role: role,
      createdAt: new Date().toISOString(),
      profileComplete: false,
    });

    return new Response(
      JSON.stringify({
        uid: user.uid,
        email: user.email,
        name: name,
        role: role,
        message: "User created successfully",
      }),
      { status: 201, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Signup error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
