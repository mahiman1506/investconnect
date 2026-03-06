"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext_Enhanced";
import ShortlistedCard from "../components/ShortlistedCard_Fixed";

export default function ShortlistedPage() {
  const { user } = useAuth();
  const [shortlisted, setShortlisted] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startupDetails, setStartupDetails] = useState({});

  useEffect(() => {
    if (user?.uid) {
      fetchShortlist();
    }
  }, [user?.uid]);

  const fetchShortlist = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/shortlist?investorId=${user.uid}`);
      const data = await response.json();

      if (data.success) {
        setShortlisted(data.data || []);
        // Fetch startup details for each shortlisted item
        data.data?.forEach((item) => {
          fetchStartupDetails(item.startupId);
        });
      }
    } catch (error) {
      console.error("Error fetching shortlist:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStartupDetails = async (startupId) => {
    try {
      const response = await fetch(`/api/startups?id=${startupId}`);
      const data = await response.json();
      if (data.data && data.data.length > 0) {
        setStartupDetails((prev) => ({
          ...prev,
          [startupId]: data.data[0],
        }));
      }
    } catch (error) {
      console.error("Error fetching startup details:", error);
    }
  };

  const handleRemove = async (startupId) => {
    try {
      const response = await fetch("/api/shortlist", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          investorId: user.uid,
          startupId,
        }),
      });

      if (response.ok) {
        setShortlisted((prev) =>
          prev.filter((item) => item.startupId !== startupId),
        );
      }
    } catch (error) {
      console.error("Error removing from shortlist:", error);
    }
  };

  const displayStartups = shortlisted.map((item) => ({
    ...item,
    ...startupDetails[item.startupId],
  }));

  return (
    <div className="min-h-screen bg-linear-to-b from-[#060B1F] to-[#030617] px-6 py-6 text-white">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Shortlisted Startups</h1>
          <p className="text-sm text-slate-400">
            Startups you've marked for further evaluation
          </p>
        </div>

        <div className="text-sm text-slate-400">
          Total:{" "}
          <span className="text-white font-medium">{shortlisted.length}</span>
        </div>
      </div>

      {loading ? (
        <div className="flex h-[55vh] flex-col items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-teal-500"></div>
          <p className="mt-4 text-slate-400">Loading...</p>
        </div>
      ) : displayStartups.length === 0 ? (
        <div className="flex h-[55vh] flex-col items-center justify-center text-center">
          <div className="mb-4 text-5xl">⭐</div>
          <h2 className="text-lg font-medium">No shortlisted startups yet</h2>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            Browse the Discover page and shortlist startups you want to track or
            invest in.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {displayStartups.map((startup) => (
            <ShortlistedCard
              key={startup.startupId}
              startup={startup}
              onRemove={handleRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
}
