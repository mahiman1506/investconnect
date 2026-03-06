"use client";

import { useEffect, useState } from "react";
import { CreditCard } from "lucide-react";
import LoanApplicationForm from "../components/LoanApplicationForm";

import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase/firebase";
import { useAuth } from "@/context/AuthContext";

export default function LoansPage() {
  const { user, loading: authLoading } = useAuth();

  const [loanApplications, setLoanApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);

  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    pending: 0,
  });

  useEffect(() => {
    if (authLoading) {
      console.log("⏳ Waiting for user auth...");
      return;
    }

    if (!user?.uid) {
      console.log("⚠ No user found after auth loaded");
      return;
    }

    console.log("✅ Logged in UID:", user.uid);
    setLoading(true);
    setError(null);

    // 🔴 IMPORTANT: NO orderBy while debugging
    const q = query(
      collection(db, "loanApplications"),
      where("entrepreneurId", "==", user.uid),
    );

    console.log("📡 Subscribing to loanApplications...");

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        console.log("📄 Snapshot received");
        console.log("➡ Documents count:", snapshot.size);

        if (snapshot.empty) {
          console.warn("⚠ No loan documents found for this user");
        }

        const loans = snapshot.docs.map((doc) => {
          const data = doc.data();

          console.log("📘 Loan document:", doc.id, data);

          return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : null,
          };
        });

        setLoanApplications(loans);

        setStats({
          total: loans.length,
          approved: loans.filter((l) => l.status === "Approved").length,
          pending: loans.filter(
            (l) => l.status === "Pending" || l.status === "Under Review",
          ).length,
        });

        setLoading(false);
      },
      (err) => {
        console.error("🔥 Firestore listener error:", err);
        setError("Failed to load loan applications");
        setLoading(false);
      },
    );

    return () => {
      console.log("🔌 Unsubscribing from Firestore listener");
      unsubscribe();
    };
  }, [user?.uid, authLoading]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "text-green-400 bg-green-400/10";
      case "Rejected":
        return "text-red-400 bg-red-400/10";
      case "Under Review":
        return "text-yellow-400 bg-yellow-400/10";
      default:
        return "text-blue-400 bg-blue-400/10";
    }
  };

  return (
    <section className="p-6 md:p-10 space-y-8 bg-slate-950 text-white min-h-screen">
      {/* Header */}
      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900/60">
        <h1 className="text-2xl font-bold">Loan Applications</h1>
        <p className="text-slate-400 text-sm">
          Track and manage your banking and loan applications
        </p>

        <div className="mt-4">
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-emerald-500 text-slate-900 rounded-xl text-sm font-medium hover:bg-emerald-400 transition flex items-center gap-2"
          >
            <CreditCard size={16} />
            Apply for Loan
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <StatCard label="Total Applications" value={stats.total} />
        <StatCard
          label="Approved"
          value={stats.approved}
          color="text-green-400"
        />
        <StatCard
          label="Under Review"
          value={stats.pending}
          color="text-yellow-400"
        />
      </div>

      {/* Content */}
      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900">
        <h2 className="text-lg font-bold mb-4">Your Loan Applications</h2>

        {loading && <Loader />}

        {!loading && error && <p className="text-red-400 text-sm">{error}</p>}

        {!loading && !error && loanApplications.length === 0 && (
          <EmptyState onApply={() => setShowForm(true)} />
        )}

        {!loading && loanApplications.length > 0 && (
          <div className="space-y-3">
            {loanApplications.map((loan) => (
              <div
                key={loan.id}
                className="border border-slate-700 rounded-xl p-4 bg-slate-950 flex justify-between"
              >
                <div>
                  <h3 className="font-semibold">
                    {loan.startupName || "Untitled Startup"}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Requested: ₹{(loan.loanAmount / 100000).toFixed(2)}L
                  </p>
                  <p className="text-xs text-slate-500">
                    Tenure: {loan.tenure} months
                  </p>

                  {loan.remarks && (
                    <p className="text-xs text-slate-400 mt-2">
                      <span className="text-slate-500">Banker's Remark:</span>{" "}
                      {loan.remarks}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      loan.status,
                    )}`}
                  >
                    {loan.status || "Pending"}
                  </span>
                  <p className="text-xs text-slate-400">
                    {loan.appliedDate ? (
                      <>
                        {new Date(loan.appliedDate).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                        <br />
                        {new Date(loan.appliedDate).toLocaleTimeString(
                          "en-IN",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}
                      </>
                    ) : (
                      "No date"
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <LoanApplicationForm
          entrepreneurId={user?.uid}
          onSubmit={() => setShowForm(false)}
          onClose={() => setShowForm(false)}
        />
      )}
    </section>
  );
}

/* ---------------- Components ---------------- */

function StatCard({ label, value, color = "text-white" }) {
  return (
    <div className="border border-slate-800 rounded-2xl p-4 bg-slate-900">
      <h2 className="text-xs text-slate-400">{label}</h2>
      <p className={`text-lg font-semibold ${color}`}>{value}</p>
    </div>
  );
}

function Loader() {
  return (
    <div className="flex justify-center py-10">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-teal-500"></div>
    </div>
  );
}

function EmptyState({ onApply }) {
  return (
    <div className="text-center py-12">
      <p className="text-slate-400">No loan applications yet</p>
      <button
        onClick={onApply}
        className="mt-4 px-4 py-2 bg-teal-500 text-slate-900 rounded-lg text-sm font-medium hover:bg-teal-400 transition"
      >
        Apply Now
      </button>
    </div>
  );
}
