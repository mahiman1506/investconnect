import { db } from "@/lib/firebase/firebase";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
  getDoc,
} from "firebase/firestore";

// Create or update entrepreneur startup profile
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      userId,
      startupName,
      industry,
      stage,
      pitchSummary,
      problem,
      targetMarket,
      investmentAmount,
      equityOffered,
      revenue,
      foundedYear,
      teamSize,
      location,
      website,
      pitchDeck,
    } = body;

    if (!userId || !startupName) {
      return new Response(
        JSON.stringify({
          error: "Missing required fields: userId, startupName",
        }),
        { status: 400 },
      );
    }

    // Check if startup already exists for this user
    const q = query(collection(db, "startups"), where("userId", "==", userId));
    const snapshot = await getDocs(q);

    let docRef;
    if (snapshot.empty) {
      // Create new startup profile
      docRef = await addDoc(collection(db, "startups"), {
        userId,
        startupName,
        industry,
        stage,
        pitchSummary,
        problem,
        targetMarket,
        investmentAmount,
        equityOffered,
        revenue,
        foundedYear,
        teamSize,
        location,
        website,
        pitchDeck,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        visible: true, // For investor discovery
      });

      return new Response(
        JSON.stringify({
          success: true,
          id: docRef.id,
          message: "Startup profile created successfully",
        }),
        { status: 201, headers: { "Content-Type": "application/json" } },
      );
    } else {
      // Update existing startup profile
      const docId = snapshot.docs[0].id;
      await updateDoc(doc(db, "startups", docId), {
        startupName,
        industry,
        stage,
        pitchSummary,
        problem,
        targetMarket,
        investmentAmount,
        equityOffered,
        revenue,
        foundedYear,
        teamSize,
        location,
        website,
        pitchDeck,
        updatedAt: new Date().toISOString(),
      });

      return new Response(
        JSON.stringify({
          success: true,
          id: docId,
          message: "Startup profile updated successfully",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
  } catch (error) {
    console.error("Create/Update startup error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

// Get all startups visible to investors or get by specific criteria
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const userId = searchParams.get("userId");
    const industry = searchParams.get("industry");
    const stage = searchParams.get("stage");

    // If specific startup ID requested, fetch by document ID
    if (id) {
      const docRef = doc(db, "startups", id);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        return new Response(
          JSON.stringify({ error: "Startup not found", success: false }),
          { status: 404, headers: { "Content-Type": "application/json" } },
        );
      }

      return new Response(
        JSON.stringify({
          success: true,
          data: { id: docSnap.id, ...docSnap.data() },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }

    let q;
    const filters = [where("visible", "==", true)];

    // Filter by user if specified
    if (userId) {
      filters.length = 0; // Clear visible filter for user-specific queries
      filters.push(where("userId", "==", userId));
    }

    // Filter by industry if specified
    if (industry && !userId) {
      filters.push(where("industry", "==", industry));
    }

    // Filter by stage if specified
    if (stage && !userId) {
      filters.push(where("stage", "==", stage));
    }

    if (filters.length > 0) {
      q = query(collection(db, "startups"), ...filters);
    } else {
      q = query(collection(db, "startups"), where("visible", "==", true));
    }

    const snapshot = await getDocs(q);
    const startups = [];

    snapshot.forEach((doc) => {
      startups.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return new Response(JSON.stringify({ success: true, data: startups }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Get startups error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

// Update startup profile details
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      return new Response(
        JSON.stringify({ error: "Missing required field: id" }),
        { status: 400 },
      );
    }

    await updateDoc(doc(db, "startups", id), {
      ...updateData,
      updatedAt: new Date().toISOString(),
    });

    return new Response(
      JSON.stringify({
        success: true,
        message: "Startup updated successfully",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Update startup error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
