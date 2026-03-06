"use client";

import {
  CreditCard,
  Users,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function BankerDashboard() {
  const [loanApplications, setLoanApplications] = useState([]);
  const [stats, setStats] = useState({
    pending: 0,
    approved: 0,
    underReview: 0,
  });
  const [showDetails, setShowDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLoanApplications();
  }, []);

  const fetchLoanApplications = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/loans");
      const data = await response.json();

      const loans = data.data || [];
      setLoanApplications(loans);

      // Calculate stats
      const statCounts = {
        pending: loans.filter((l) => l.status === "Pending").length,
        approved: loans.filter((l) => l.status === "Approved").length,
        underReview: loans.filter((l) => l.status === "Under Review").length,
      };
      setStats(statCounts);
    } catch (error) {
      console.error("Error fetching loan applications:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (loanId, newStatus, remarks = "") => {
    try {
      const response = await fetch("/api/loans", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: loanId,
          status: newStatus,
          remarks,
          approvalDate: new Date().toISOString(),
        }),
      });

      const data = await response.json();
      if (response.ok) {
        // Refresh the list
        fetchLoanApplications();
        setShowDetails(null);
      } else {
        alert("Error updating loan status: " + data.error);
      }
    } catch (error) {
      console.error("Error updating loan:", error);
    }
  };

  const pendingLoans = loanApplications.filter((l) => l.status === "Pending");
  const recentLoans = loanApplications.slice(0, 5);

  return (
    <div className="space-y-6 p-6">
      {/* Page Title */}
      <div>
        <h2 className="text-lg font-semibold text-white">Banker Dashboard</h2>
        <p className="text-sm text-slate-400">
          Overview of loan activity and borrower performance
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Pending Loans"
          value={stats.pending}
          icon={CreditCard}
          accent="indigo"
        />
        <StatCard
          title="Active Borrowers"
          value={loanApplications.length}
          icon={Users}
          accent="sky"
        />
        <StatCard
          title="Approved Loans"
          value={stats.approved}
          icon={CheckCircle}
          accent="emerald"
        />
        <StatCard
          title="Under Review"
          value={stats.underReview}
          icon={AlertTriangle}
          accent="rose"
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Loan Requests */}
        <div className="xl:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-white mb-4">
            Loan Applications
          </h3>

          {loading ? (
            <p className="text-slate-400 text-sm">Loading...</p>
          ) : recentLoans.length === 0 ? (
            <p className="text-slate-400 text-sm">No loan applications yet</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {recentLoans.map((loan) => (
                <div
                  key={loan.id}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 hover:border-slate-700 cursor-pointer transition"
                  onClick={() => setShowDetails(loan)}
                >
                  <div className="flex-1">
                    <p className="text-sm text-slate-200 font-medium">
                      {loan.startupName}
                    </p>
                    <p className="text-xs text-slate-400">
                      Loan: ₹{Number(loan.loanAmount).toLocaleString()} •{" "}
                      {loan.loanType}
                    </p>
                  </div>

                  <span
                    className={`text-xs px-2 py-1 rounded-lg whitespace-nowrap ml-2 ${
                      loan.status === "Approved"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : loan.status === "Pending"
                          ? "bg-indigo-500/15 text-indigo-400"
                          : loan.status === "Rejected"
                            ? "bg-red-500/15 text-red-400"
                            : "bg-amber-500/15 text-amber-400"
                    }`}
                  >
                    {loan.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {recentLoans.length > 5 && (
            <p className="text-xs text-slate-500 mt-3">
              Showing {recentLoans.length} of {loanApplications.length} loans
            </p>
          )}
        </div>

        {/* Side Insights */}
        <div className="space-y-6">
          {/* Pending Count */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">
              Quick Actions
            </h3>

            <div className="space-y-2">
              <button className="w-full px-3 py-2 bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 rounded-lg text-xs font-medium hover:bg-indigo-500/25 transition">
                Review Pending ({stats.pending})
              </button>
              <button className="w-full px-3 py-2 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-medium hover:bg-emerald-500/25 transition">
                View Approved ({stats.approved})
              </button>
            </div>

            <div className="mt-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
              <p className="text-xs text-indigo-200">
                <strong>{pendingLoans.length}</strong> applications awaiting
                your review
              </p>
            </div>
          </div>

          {/* Monthly Disbursement */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">
              Monthly Disbursement
            </h3>

            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-400">
                <TrendingUp className="h-5 w-5" />
              </div>

              <div>
                <p className="text-lg font-semibold text-white">
                  ₹
                  {(
                    loanApplications
                      .filter((l) => l.status === "Approved")
                      .reduce((sum, l) => sum + Number(l.loanAmount), 0) /
                    10000000
                  ).toFixed(1)}{" "}
                  Cr
                </p>
                <p className="text-xs text-slate-400">Approved total</p>
              </div>
            </div>
          </div>

          {/* Meetings */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">
              Upcoming Tasks
            </h3>

            <div className="space-y-3">
              {pendingLoans.length > 0 && (
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <Calendar className="h-4 w-4 text-indigo-400" />
                  Review {pendingLoans.length} pending applications
                </div>
              )}
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Calendar className="h-4 w-4 text-amber-400" />
                Loan Approval Committee Meeting
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Detail Modal */}
      {showDetails && (
        <LoanDetailModal
          loan={showDetails}
          onClose={() => setShowDetails(null)}
          onStatusUpdate={handleStatusUpdate}
        />
      )}
    </div>
  );
}

/* ---------- Stat Card Component ---------- */
function StatCard({ title, value, icon: Icon, accent }) {
  const accentMap = {
    indigo: "bg-indigo-500/15 text-indigo-400",
    sky: "bg-sky-500/15 text-sky-400",
    emerald: "bg-emerald-500/15 text-emerald-400",
    rose: "bg-rose-500/15 text-rose-400",
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 flex items-center justify-between">
      <div>
        <p className="text-xs text-slate-400">{title}</p>
        <p className="text-lg font-semibold text-white mt-1">{value}</p>
      </div>

      <div
        className={`h-11 w-11 rounded-xl flex items-center justify-center ${accentMap[accent]}`}
      >
        <Icon className="h-5 w-5" />
      </div>
    </div>
  );
}

/* ---------- Loan Detail Modal Component ---------- */
function LoanDetailModal({ loan, onClose, onStatusUpdate }) {
  const [remarks, setRemarks] = useState("");
  const [selectedStatus, setSelectedStatus] = useState(loan.status);

  const handleApprove = () => {
    onStatusUpdate(loan.id, "Approved", remarks);
  };

  const handleReject = () => {
    onStatusUpdate(loan.id, "Rejected", remarks);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-2xl border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-slate-900 border-b border-slate-700 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">{loan.startupName}</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Loan Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className="text-xs text-slate-400 mb-1">Loan Amount</p>
              <p className="text-xl font-semibold text-white">
                ₹{Number(loan.loanAmount).toLocaleString()}
              </p>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className="text-xs text-slate-400 mb-1">Tenure</p>
              <p className="text-xl font-semibold text-white">
                {loan.tenure} months
              </p>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className="text-xs text-slate-400 mb-1">Loan Type</p>
              <p className="text-xl font-semibold text-white">
                {loan.loanType}
              </p>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className="text-xs text-slate-400 mb-1">Interest Rate</p>
              <p className="text-xl font-semibold text-white">
                {loan.interestRate}%
              </p>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className="text-xs text-slate-400 mb-1">Purpose</p>
              <p className="text-sm font-semibold text-white">{loan.purpose}</p>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className="text-xs text-slate-400 mb-1">Current Status</p>
              <p className="text-sm font-semibold text-indigo-400">
                {loan.status}
              </p>
            </div>
          </div>

          {/* Additional Info */}
          {loan.industry && (
            <div>
              <p className="text-sm text-slate-400 mb-2">Industry</p>
              <p className="text-slate-200">{loan.industry}</p>
            </div>
          )}

          {loan.revenue && (
            <div>
              <p className="text-sm text-slate-400 mb-2">Annual Revenue</p>
              <p className="text-slate-200">
                ₹{Number(loan.revenue).toLocaleString()}
              </p>
            </div>
          )}

          {loan.collateral && (
            <div>
              <p className="text-sm text-slate-400 mb-2">Collateral</p>
              <p className="text-slate-200">{loan.collateral}</p>
            </div>
          )}

          {loan.documents && (
            <div>
              <p className="text-sm text-slate-400 mb-2">Documents</p>
              <p className="text-slate-200">{loan.documents}</p>
            </div>
          )}

          {loan.appliedDate && (
            <div>
              <p className="text-sm text-slate-400 mb-2">Applied On</p>
              <p className="text-slate-200">
                {new Date(loan.appliedDate).toLocaleDateString()}
              </p>
            </div>
          )}

          {/* Remarks */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Review Remarks
            </label>
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Add your review notes..."
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none resize-none"
              rows="3"
            />
          </div>

          {/* Action Buttons */}
          {loan.status === "Pending" && (
            <div className="flex gap-3">
              <button
                onClick={handleReject}
                className="flex-1 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition font-medium"
              >
                Reject Application
              </button>
              <button
                onClick={() => onStatusUpdate(loan.id, "Under Review")}
                className="flex-1 px-4 py-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 transition font-medium"
              >
                Move to Review
              </button>
              <button
                onClick={handleApprove}
                className="flex-1 px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition font-medium"
              >
                Approve
              </button>
            </div>
          )}

          {loan.status === "Under Review" && (
            <div className="flex gap-3">
              <button
                onClick={handleReject}
                className="flex-1 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition font-medium"
              >
                Reject
              </button>
              <button
                onClick={handleApprove}
                className="flex-1 px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition font-medium"
              >
                Approve
              </button>
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full px-4 py-2 rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
