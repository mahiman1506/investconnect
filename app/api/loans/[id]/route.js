import { db } from "@/lib/firebase/firebase";
import { doc, updateDoc, getDoc } from "firebase/firestore";

// PUT: Update specific loan application
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { status, remarks, approvalDate } = body;

    if (!status) {
      return new Response(
        JSON.stringify({
          error: "Missing required field: status",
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
    console.error("Update loan error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}

// GET: Fetch specific loan by ID
export async function GET(request, { params }) {
  try {
    const { id } = params;

    const docSnap = await getDoc(doc(db, "loanApplications", id));

    if (!docSnap.exists()) {
      return new Response(JSON.stringify({ error: "Loan not found" }), {
        status: 404,
      });
    }

    return new Response(
      JSON.stringify({
        success: true,
        data: {
          id: docSnap.id,
          ...docSnap.data(),
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Get loan error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
