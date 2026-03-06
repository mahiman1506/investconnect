"use client";

import { useState, useEffect } from "react";
import {
  Filter,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  MessageSquare,
} from "lucide-react";

const statusStyle = {
  Pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  Approved: "bg-green-500/15 text-green-400 border-green-500/30",
  Rejected: "bg-red-500/15 text-red-400 border-red-500/30",
  "Under Review": "bg-blue-500/15 text-blue-400 border-blue-500/30",
};

export default function BankerLoansPage() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [remarks, setRemarks] = useState("");
  const [showRemarksModal, setShowRemarksModal] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/loans");
      const data = await response.json();

      if (data.success) {
        setLoans(data.data || []);

        // Calculate stats
        const allLoans = data.data || [];
        setStats({
          total: allLoans.length,
          pending: allLoans.filter((l) => l.status === "Pending").length,
          approved: allLoans.filter((l) => l.status === "Approved").length,
          rejected: allLoans.filter((l) => l.status === "Rejected").length,
        });
      }
    } catch (error) {
      console.error("Error fetching loans:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (loanId, newStatus) => {
    try {
      const response = await fetch(`/api/loans/${loanId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: newStatus,
          remarks: remarks,
        }),
      });

      if (response.ok) {
        setRemarks("");
        setShowRemarksModal(false);
        setSelectedLoan(null);
        fetchLoans();
        alert(`Loan ${newStatus.toLowerCase()} successfully!`);
      }
    } catch (error) {
      console.error("Error updating loan:", error);
      alert("Failed to update loan");
    }
  };

  const openRemarksModal = (loan) => {
    setSelectedLoan(loan);
    setRemarks(loan.remarks || "");
    setShowRemarksModal(true);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">
            Loan Applications
          </h1>
          <p className="text-sm text-slate-400">
            Review and manage entrepreneur loan applications
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800">
            <Filter size={16} />
            Filter
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: "Total Applications", value: stats.total },
          {
            label: "Pending Review",
            value: stats.pending,
            color: "text-yellow-400",
          },
          { label: "Approved", value: stats.approved, color: "text-green-400" },
          { label: "Rejected", value: stats.rejected, color: "text-red-400" },
        ].map((item, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800 bg-linear-to-br from-slate-900 to-slate-950 p-5"
          >
            <p className="text-sm text-slate-400">{item.label}</p>
            <p
              className={`mt-2 text-2xl font-semibold ${item.color || "text-white"}`}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Loans Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur">
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-teal-500 mx-auto"></div>
            <p className="mt-4 text-slate-400">Loading loans...</p>
          </div>
        ) : loans.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-slate-400">No loan applications found</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="px-5 py-4 text-left">Startup</th>
                <th className="px-5 py-4 text-left">Entrepreneur</th>
                <th className="px-5 py-4 text-left">Amount</th>
                <th className="px-5 py-4 text-left">Tenure</th>
                <th className="px-5 py-4 text-left">Status</th>
                <th className="px-5 py-4 text-left">Applied</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
                <tr
                  key={loan.id}
                  className="border-t border-slate-800 hover:bg-slate-800/40 transition"
                >
                  <td className="px-5 py-4 text-white font-medium">
                    {loan.startupName}
                  </td>
                  <td className="px-5 py-4 text-slate-300">
                    {loan.entrepreneurId?.slice(0, 8)}...
                  </td>
                  <td className="px-5 py-4 text-slate-300">
                    ₹{(loan.loanAmount / 100000).toFixed(2)}L
                  </td>
                  <td className="px-5 py-4 text-slate-300">
                    {loan.tenure} months
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${
                        statusStyle[loan.status] ||
                        "bg-slate-500/15 text-slate-300 border-slate-500/30"
                      }`}
                    >
                      {loan.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-300 text-xs">
                    {new Date(loan.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openRemarksModal(loan)}
                        className="rounded-lg p-2 hover:bg-slate-800 text-slate-400 hover:text-blue-400 transition"
                        title="Add remarks"
                      >
                        <MessageSquare size={16} />
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(loan.id, "Approved")}
                        disabled={loan.status === "Approved"}
                        className="rounded-lg p-2 hover:bg-slate-800 text-green-400 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        title="Approve"
                      >
                        <CheckCircle size={16} />
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(loan.id, "Rejected")}
                        disabled={loan.status === "Rejected"}
                        className="rounded-lg p-2 hover:bg-slate-800 text-red-400 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        title="Reject"
                      >
                        <XCircle size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Remarks Modal */}
      {showRemarksModal && selectedLoan && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-2xl border border-slate-700 max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-white mb-4">
              Add Remarks - {selectedLoan.startupName}
            </h2>

            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Enter your remarks..."
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-teal-500 focus:outline-none mb-4"
              rows="4"
            />

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowRemarksModal(false);
                  setSelectedLoan(null);
                }}
                className="flex-1 px-4 py-2 border border-slate-600 text-white rounded-lg hover:bg-slate-800 transition"
              >
                Cancel
              </button>
              <button
                onClick={() =>
                  handleStatusUpdate(selectedLoan.id, "Under Review")
                }
                className="flex-1 px-4 py-2 bg-teal-500 text-slate-900 font-medium rounded-lg hover:bg-teal-400 transition"
              >
                Save & Mark Under Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
