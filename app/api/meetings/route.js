import { db } from "@/lib/firebase/firebase";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";

export async function POST(request) {
  try {
    const body = await request.json();
    const { participant1Id, participant2Id, type, scheduledTime } = body;

    if (!participant1Id || !participant2Id) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400 },
      );
    }

    const docRef = await addDoc(collection(db, "meetings"), {
      participant1Id,
      participant2Id,
      type,
      scheduledTime,
      createdAt: new Date().toISOString(),
      status: "Scheduled",
    });

    return new Response(JSON.stringify({ success: true, id: docRef.id }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Create meeting error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    let q;
    if (userId) {
      q = query(
        collection(db, "meetings"),
        where("participant1Id", "==", userId),
      );
    }

    const snapshot = await getDocs(q || collection(db, "meetings"));
    const meetings = [];

    snapshot.forEach((doc) => {
      meetings.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return new Response(JSON.stringify({ success: true, data: meetings }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Get meetings error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
