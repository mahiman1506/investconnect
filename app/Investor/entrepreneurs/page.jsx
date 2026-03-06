"use client";

import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  where,
  doc,
  getDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase/firebase";
import EntrepreneurCard from "../components/EntrepreneurCard";

export default function EntrepreneursPage() {
  const [entrepreneurs, setEntrepreneurs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEntrepreneurs = async () => {
      try {
        // 1️⃣ Get users with role Entrepreneur
        const usersQuery = query(
          collection(db, "user"),
          where("role", "==", "Entrepreneur"),
        );

        const usersSnapshot = await getDocs(usersQuery);

        // 2️⃣ Merge with profile data
        const data = await Promise.all(
          usersSnapshot.docs.map(async (userDoc) => {
            const uid = userDoc.id;
            const userData = userDoc.data();

            const profileRef = doc(db, "profile", uid);
            const profileSnap = await getDoc(profileRef);

            if (!profileSnap.exists()) return null;

            return {
              id: uid,
              name: userData.name, // ✅ from users
              ...profileSnap.data(), // ✅ from profiles
            };
          }),
        );

        setEntrepreneurs(data.filter(Boolean));
      } catch (error) {
        console.error("Error fetching entrepreneurs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEntrepreneurs();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-b from-[#060B1F] to-[#030617] px-6 py-6 text-white">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Entrepreneurs</h1>
          <p className="text-sm text-slate-400">
            Founders actively raising or building startups
          </p>
        </div>

        <div className="text-sm text-slate-400">
          Total:{" "}
          <span className="text-white font-medium">{entrepreneurs.length}</span>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex h-[55vh] items-center justify-center">
          <div className="animate-pulse text-slate-400">
            Loading entrepreneurs...
          </div>
        </div>
      ) : entrepreneurs.length === 0 ? (
        <div className="flex h-[55vh] flex-col items-center justify-center text-center">
          <h2 className="text-lg font-medium">No entrepreneurs found</h2>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {entrepreneurs.map((founder) => (
            <EntrepreneurCard key={founder.id} founder={founder} />
          ))}
        </div>
      )}
    </div>
  );
}
