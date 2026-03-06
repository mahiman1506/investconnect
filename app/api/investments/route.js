import { db } from "@/lib/firebase/firebase";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";

export async function POST(request) {
  try {
    const body = await request.json();
    const { investorId, startupId, amount, equity } = body;

    if (!investorId || !startupId || !amount) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400 },
      );
    }

    const docRef = await addDoc(collection(db, "investments"), {
      investorId,
      startupId,
      amount,
      equity,
      createdAt: new Date().toISOString(),
      status: "Pending",
    });

    return new Response(JSON.stringify({ success: true, id: docRef.id }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Create investment error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const investorId = searchParams.get("investorId");

    let q;
    if (investorId) {
      q = query(
        collection(db, "investments"),
        where("investorId", "==", investorId),
      );
    }

    const snapshot = await getDocs(q || collection(db, "investments"));
    const investments = [];

    snapshot.forEach((doc) => {
      investments.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return new Response(JSON.stringify({ success: true, data: investments }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Get investments error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
