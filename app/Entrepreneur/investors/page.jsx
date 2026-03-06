"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase/firebase";

export default function Page() {
  const [investors, setInvestors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvestors = async () => {
      try {
        // 1. Fetch users with role = investor
        const usersQuery = query(
          collection(db, "user"),
          where("role", "==", "Investor"),
        );
        const usersSnap = await getDocs(usersQuery);

        const users = usersSnap.docs.map((doc) => ({
          uid: doc.id,
          ...doc.data(),
        }));

        // 2. Fetch all profiles
        const profilesSnap = await getDocs(collection(db, "profile"));
        const profiles = profilesSnap.docs.map((doc) => ({
          uid: doc.id,
          ...doc.data(),
        }));

        // 3. Merge users + profiles
        const merged = users.map((user) => ({
          ...user,
          profile: profiles.find((p) => p.uid === user.uid) || {},
        }));

        setInvestors(merged);
      } catch (error) {
        console.error("Error fetching investors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInvestors();
  }, []);

  if (loading) {
    return <p className="text-slate-400 p-6">Loading investors...</p>;
  }

  return (
    <section className="p-6 md:p-10 space-y-8 bg-slate-950 text-white min-h-screen">
      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900/60">
        <h1 className="text-2xl font-bold">Investors</h1>
        <p className="text-slate-400 text-sm">
          Monitor and manage investor interest for your startup
        </p>
      </div>

      <div className="space-y-4">
        {investors.length === 0 && (
          <p className="text-slate-400">No investors found.</p>
        )}

        {investors.map((investor) => (
          <div
            key={investor.uid}
            className="border border-slate-800 rounded-2xl p-4 bg-slate-900 flex justify-between items-center"
          >
            <div>
              <h2 className="font-semibold">
                {investor.name || "Unnamed Investor"}
              </h2>
              <p className="text-xs text-slate-400">
                {investor.profile?.investorType || "Investor"} –{" "}
                {investor.location || "Unknown"}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {investor.profile?.industries?.map((industry, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 text-xs rounded-lg bg-slate-800 border border-slate-700"
                  >
                    {industry}
                  </span>
                ))}
              </div>
              <p className="text-base text-slate-400">
                Budget: ₹{investor.profile?.budgetRange || "N/A"}
              </p>
            </div>

            <div className="flex gap-3">
              <button className="px-3 py-1 border border-emerald-500 rounded-lg text-xs hover:bg-slate-800 transition">
                Message
              </button>
              <button className="px-3 py-1 border border-cyan-500 rounded-lg text-xs hover:bg-slate-800 transition">
                Schedule
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
