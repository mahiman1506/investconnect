import { db } from "@/lib/firebase/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

const MAINTENANCE_DOC_ID = "maintenance_settings";

export async function GET(request) {
  try {
    const docRef = doc(db, "settings", MAINTENANCE_DOC_ID);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return new Response(JSON.stringify(docSnap.data()), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Return default settings if not found
    return new Response(JSON.stringify({ enabled: false, message: "" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Get maintenance settings error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { enabled, message } = body;

    await setDoc(doc(db, "settings", MAINTENANCE_DOC_ID), {
      enabled,
      message,
      updatedAt: new Date().toISOString(),
    });

    return new Response(
      JSON.stringify({
        success: true,
        message: "Maintenance settings updated",
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error("Update maintenance settings error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
