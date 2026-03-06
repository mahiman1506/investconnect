import { db } from "@/lib/firebase/firebase";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

// POST: Add startup to investor's shortlist
export async function POST(request) {
  try {
    const body = await request.json();
    const { investorId, startupId, startupName } = body;

    if (!investorId || !startupId) {
      return new Response(
        JSON.stringify({
          error: "Missing required fields: investorId, startupId",
        }),
        { status: 400 },
      );
    }

    // Check if already shortlisted
    const q = query(
      collection(db, "shortlist"),
      where("investorId", "==", investorId),
      where("startupId", "==", startupId),
    );
    const existingSnapshot = await getDocs(q);

    if (!existingSnapshot.empty) {
      return new Response(
        JSON.stringify({ error: "This startup is already shortlisted" }),
        { status: 400 },
      );
    }

    const docRef = await addDoc(collection(db, "shortlist"), {
      investorId,
      startupId,
      startupName,
      createdAt: new Date().toISOString(),
    });

    return new Response(
      JSON.stringify({
        success: true,
        id: docRef.id,
        message: "Startup shortlisted successfully",
      }),
      { status: 201, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Add shortlist error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

// GET: Fetch investor's shortlist
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const investorId = searchParams.get("investorId");

    if (!investorId) {
      return new Response(
        JSON.stringify({ error: "Missing investorId parameter" }),
        { status: 400 },
      );
    }

    const q = query(
      collection(db, "shortlist"),
      where("investorId", "==", investorId),
    );
    const snapshot = await getDocs(q);

    const shortlist = [];
    snapshot.forEach((doc) => {
      shortlist.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return new Response(JSON.stringify({ success: true, data: shortlist }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Get shortlist error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

// DELETE: Remove startup from shortlist
export async function DELETE(request) {
  try {
    const body = await request.json();
    const { investorId, startupId } = body;

    if (!investorId || !startupId) {
      return new Response(
        JSON.stringify({
          error: "Missing required fields: investorId, startupId",
        }),
        { status: 400 },
      );
    }

    const q = query(
      collection(db, "shortlist"),
      where("investorId", "==", investorId),
      where("startupId", "==", startupId),
    );
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return new Response(
        JSON.stringify({ error: "Shortlist entry not found" }),
        { status: 404 },
      );
    }

    await deleteDoc(doc(db, "shortlist", snapshot.docs[0].id));

    return new Response(
      JSON.stringify({
        success: true,
        message: "Startup removed from shortlist",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Delete shortlist error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
