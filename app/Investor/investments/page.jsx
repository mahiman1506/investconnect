"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext_Enhanced";
import InvestmentCard from "../components/InvestmentCard";

export default function InvestmentsPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState("active");
  const [investments, setInvestments] = useState([]);
  const [startupDetails, setStartupDetails] = useState({});
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalInvested: 0,
    currentValue: 0,
    activeCount: 0,
  });

  useEffect(() => {
    if (user?.uid) {
      fetchInvestments();
    }
  }, [user?.uid]);

  const fetchInvestments = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/investments?investorId=${user.uid}`);
      const data = await response.json();

      if (data.success) {
        setInvestments(data.data || []);
        // Fetch startup details for each investment
        data.data?.forEach((inv) => {
          fetchStartupDetails(inv.startupId);
        });

        // Calculate stats
        const totalInvested = (data.data || []).reduce(
          (sum, inv) => sum + inv.amount,
          0,
        );
        const currentValue = totalInvested * 1.15;
        setStats({
          totalInvested,
          currentValue,
          activeCount: (data.data || []).length,
        });
      }
    } catch (error) {
      console.error("Error fetching investments:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStartupDetails = async (startupId) => {
    try {
      const response = await fetch(`/api/startups?id=${startupId}`);
      if (!response.ok) {
        console.error(`Failed to fetch startup: ${response.status}`);
        return;
      }
      const data = await response.json();
      if (data.success && data.data) {
        setStartupDetails((prev) => ({
          ...prev,
          [startupId]: data.data,
        }));
      }
    } catch (error) {
      console.error("Error fetching startup details:", error);
    }
  };

  const displayInvestments = investments.map((inv) => ({
    ...inv,
    startup: startupDetails[inv.startupId],
  }));

  const activeInvestments = displayInvestments.filter(
    (inv) => inv.status !== "exited",
  );
  const exitedInvestments = displayInvestments.filter(
    (inv) => inv.status === "exited",
  );

  return (
    <div className="min-h-screen bg-linear-to-b from-[#060B1F] to-[#030617] px-6 py-6 text-white">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Investments</h1>
        <p className="text-sm text-slate-400">
          Track your portfolio, returns, and ownership
        </p>
      </div>

      {/* Portfolio Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Invested"
          value={`₹${(stats.totalInvested / 10000000).toFixed(2)}Cr`}
        />
        <SummaryCard
          title="Current Value"
          value={`₹${(stats.currentValue / 10000000).toFixed(2)}Cr`}
          highlight
        />
        <SummaryCard title="IRR" value="15%" highlight />
        <SummaryCard title="Active Startups" value={stats.activeCount} />
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-2 rounded-xl border border-white/10 bg-white/5 p-1">
        {["active", "exited"].map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === item
                ? "bg-teal-500 text-black"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {item === "active" ? "Active Investments" : "Exited"}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex h-[50vh] flex-col items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-teal-500"></div>
          <p className="mt-4 text-slate-400">Loading investments...</p>
        </div>
      ) : tab === "active" && activeInvestments.length === 0 ? (
        <div className="flex h-[50vh] flex-col items-center justify-center text-center">
          <div className="mb-4 text-5xl">💼</div>
          <h2 className="text-lg font-medium">No active investments</h2>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            Your active investments will appear here once you invest.
          </p>
        </div>
      ) : tab === "exited" && exitedInvestments.length === 0 ? (
        <div className="flex h-[50vh] flex-col items-center justify-center text-center">
          <div className="mb-4 text-5xl">🎯</div>
          <h2 className="text-lg font-medium">No exited investments</h2>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            Exited investments will be listed here for reference.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {(tab === "active" ? activeInvestments : exitedInvestments).map(
            (investment) => (
              <InvestmentCard
                key={investment.id}
                investment={investment}
                startup={investment.startup}
              />
            ),
          )}
        </div>
      )}
    </div>
  );
}

function SummaryCard({ title, value, highlight }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <p className="text-sm text-slate-400">{title}</p>
      <p
        className={`mt-1 text-xl font-semibold ${
          highlight ? "text-teal-400" : "text-white"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
