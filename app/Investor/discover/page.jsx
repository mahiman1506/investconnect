"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext_Enhanced";
import FilterBar from "../components/FilterBar";
import StartupSkeleton from "../components/StartupSkeleton";
import StartupCard from "../components/StartupCard";
import InvestmentModal from "../components/InvestmentModal";

export default function DiscoverPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [startups, setStartups] = useState([]);
  const [filteredStartups, setFilteredStartups] = useState([]);
  const [filters, setFilters] = useState({
    industry: "",
    stage: "",
    searchTerm: "",
  });
  const [selectedStartup, setSelectedStartup] = useState(null);
  const [showInvestModal, setShowInvestModal] = useState(false);

  // Fetch startups on component mount
  useEffect(() => {
    fetchStartups();
  }, []);

  // Apply filters whenever they change
  useEffect(() => {
    applyFilters();
  }, [filters, startups]);

  const fetchStartups = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/startups");

      if (!response.ok) throw new Error("Failed to fetch startups");

      const data = await response.json();
      setStartups(data.data || []);
    } catch (error) {
      console.error("Error fetching startups:", error);
      setStartups([]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = startups;

    if (filters.industry && filters.industry !== "all") {
      filtered = filtered.filter((s) => s.industry === filters.industry);
    }

    if (filters.stage && filters.stage !== "all") {
      filtered = filtered.filter((s) => s.stage === filters.stage);
    }

    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.startupName?.toLowerCase().includes(term) ||
          s.pitchSummary?.toLowerCase().includes(term) ||
          s.problem?.toLowerCase().includes(term),
      );
    }

    setFilteredStartups(filtered);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  const handleInvest = (startup) => {
    setSelectedStartup(startup);
    setShowInvestModal(true);
  };

  const handleShortlist = async (startupId) => {
    try {
      const startup = startups.find((s) => s.id === startupId);
      const response = await fetch("/api/shortlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          investorId: user.uid,
          startupId: startupId,
          startupName: startup?.startupName,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Added to shortlist!");
      } else {
        alert(data.error || "Failed to shortlist");
      }
    } catch (error) {
      console.error("Error shortlisting:", error);
      alert("Error adding to shortlist");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#060B1F] to-[#030617] px-6 py-6 text-white">
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Discover Startups</h1>
        <p className="text-sm text-slate-400">
          Explore verified startups and investment opportunities
        </p>
      </div>

      {/* Filters */}
      <FilterBar onFilterChange={handleFilterChange} />

      {/* Content */}
      <div className="mt-6">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <StartupSkeleton key={i} />
            ))}
          </div>
        ) : filteredStartups.length === 0 ? (
          <div className="flex h-[50vh] flex-col items-center justify-center text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h2 className="text-lg font-medium">No startups found</h2>
            <p className="mt-1 max-w-md text-sm text-slate-400">
              Try adjusting your filters to find more startups
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredStartups.map((startup) => (
              <StartupCard
                key={startup.id}
                startup={startup}
                onInvest={handleInvest}
                onShortlist={handleShortlist}
              />
            ))}
          </div>
        )}
      </div>

      {/* Investment Modal */}
      {showInvestModal && selectedStartup && (
        <InvestmentModal
          startup={selectedStartup}
          investorId={user?.uid}
          onSubmit={() => {
            setShowInvestModal(false);
            fetchStartups();
          }}
          onClose={() => {
            setShowInvestModal(false);
            setSelectedStartup(null);
          }}
        />
      )}
    </div>
  );
}
