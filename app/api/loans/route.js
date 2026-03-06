import { db } from "@/lib/firebase/firebase";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";

// POST: Create a new loan application
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      entrepreneurId,
      startupId,
      loanAmount,
      tenure,
      purpose,
      loanType,
      interestRate,
      startupName,
      industry,
      revenue,
      collateral,
      documents,
    } = body;

    if (!entrepreneurId || !loanAmount || !tenure) {
      return new Response(
        JSON.stringify({
          error: "Missing required fields: entrepreneurId, loanAmount, tenure",
        }),
        { status: 400 },
      );
    }

    const docRef = await addDoc(collection(db, "loanApplications"), {
      entrepreneurId,
      startupId,
      loanAmount,
      tenure,
      purpose,
      loanType,
      interestRate,
      startupName,
      industry,
      revenue,
      collateral,
      documents,
      createdAt: new Date().toISOString(),
      status: "Pending",
      appliedDate: new Date().toISOString(),
    });

    return new Response(
      JSON.stringify({
        success: true,
        id: docRef.id,
        message: "Loan application submitted successfully",
      }),
      { status: 201, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Create loan application error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

// GET: Fetch loan applications
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const entrepreneurId = searchParams.get("entrepreneurId");
    const status = searchParams.get("status");
    const startupId = searchParams.get("startupId");

    let q;
    const filters = [];

    if (entrepreneurId) {
      filters.push(where("entrepreneurId", "==", entrepreneurId));
    }

    if (startupId) {
      filters.push(where("startupId", "==", startupId));
    }

    if (status) {
      filters.push(where("status", "==", status));
    }

    if (filters.length > 0) {
      q = query(collection(db, "loanApplications"), ...filters);
    } else {
      q = collection(db, "loanApplications");
    }

    const snapshot = await getDocs(q);
    const loans = [];

    snapshot.forEach((doc) => {
      loans.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return new Response(JSON.stringify({ success: true, data: loans }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Get loan applications error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, status, remarks, approvalDate } = body;

    if (!id || !status) {
      return new Response(
        JSON.stringify({
          error: "Missing required fields: id, status",
        }),
        { status: 400 },
      );
    }

    const validStatuses = [
      "Pending",
      "Under Review",
      "Approved",
      "Rejected",
      "Disbursed",
    ];
    if (!validStatuses.includes(status)) {
      return new Response(
        JSON.stringify({
          error: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
        }),
        { status: 400 },
      );
    }

    const updateData = {
      status,
      updatedAt: new Date().toISOString(),
    };

    if (remarks) updateData.remarks = remarks;
    if (approvalDate) updateData.approvalDate = approvalDate;

    await updateDoc(doc(db, "loanApplications", id), updateData);

    return new Response(
      JSON.stringify({
        success: true,
        message: "Loan application updated successfully",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Update loan application error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
