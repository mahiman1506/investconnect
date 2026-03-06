"use client";

import { getAuth } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/firebase";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Loading from "@/components/loading";

export default function Page() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        router.push("/login");
        return;
      }

      const ref = doc(db, "profile", user.uid);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setProfile(snap.data());
      }

      setLoading(false);
    };

    fetchProfile();
  }, [router]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center text-slate-400">
        <Loading />
      </div>
    );
  }

  const requiredFields = [
    "startupName",
    "industry",
    "stage",
    "location",
    "problem",
    "solution",
    "website",
  ];

  const completedCount = requiredFields.filter((f) => profile?.[f]).length;

  const completion = Math.round((completedCount / requiredFields.length) * 100);

  const isProfileIncomplete = completion < 100;

  return (
    <section className="p-6 md:p-10 space-y-8">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">Startup Profile</h2>
          <p className="text-sm text-slate-400">
            This information is visible to investors
          </p>
        </div>

        <button
          onClick={() => router.push("/Entrepreneur/profile/edit")}
          className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-emerald-400"
        >
          Edit Profile
        </button>
      </div>

      {/* INCOMPLETE WARNING */}
      {isProfileIncomplete && (
        <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 flex items-center justify-between">
          <p className="text-sm text-amber-300">
            Your startup profile is incomplete. Complete it to attract
            investors.
          </p>
          <button
            onClick={() => router.push("/Entrepreneur/profile/edit")}
            className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-medium text-slate-900"
          >
            Complete Profile
          </button>
        </div>
      )}

      {/* PROFILE COMPLETION */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-300">Profile Completion</span>
          <span className="text-sm text-emerald-400">{completion}%</span>
        </div>

        <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>

      {/* OVERVIEW */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Overview</h3>

        <div className="grid md:grid-cols-3 gap-6">
          <Info
            label="Startup Name"
            value={
              <span className="flex items-center gap-1.5">
                {profile?.startupName}

                <img
                  src="/icons/verified green.png"
                  alt="Verified icon"
                  title="Verification badge (visual test)"
                  className="h-5 w-5"
                />
              </span>
            }
          />

          <Info label="Industry" value={profile?.industry} />
          <Info label="Stage" value={profile?.stage} />
          <Info label="Founded" value={profile?.foundedYear} />
          <Info label="Location" value={profile?.location} />
          <Info label="Website" value={profile?.website} link />
        </div>
      </div>

      {/* PROBLEM & SOLUTION */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card title="Problem" text={profile?.problem} />
        <Card title="Solution" text={profile?.solution} />
      </div>

      {/* METRICS */}
      <div className="grid md:grid-cols-3 gap-6">
        <Metric label="Team Size" value={profile?.teamSize || "0"} />
        <Metric label="Users" value={profile?.users || "0"} />
        <Metric
          label="Monthly Growth"
          value={`${profile?.monthlyGrowth || 0}%`}
          highlight
        />
        <Metric
          label="Revenue"
          value={
            profile?.revenue
              ? `₹ ${Number(profile.revenue).toLocaleString("en-IN")}`
              : "₹0"
          }
        />
      </div>
    </section>
  );
}

/* ---------- SMALL REUSABLE UI ---------- */

function Info({ label, value, link }) {
  if (!value) return null;

  const isJSX = typeof value === "object";

  if (link && !isJSX) {
    const stringValue = String(value).trim();
    const formattedUrl =
      stringValue.startsWith("http://") || stringValue.startsWith("https://")
        ? stringValue
        : `https://${stringValue}`;

    return (
      <div>
        <p className="text-xs text-slate-400">{label}</p>
        <a
          href={formattedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-emerald-400 hover:underline break-all"
        >
          {stringValue}
        </a>
      </div>
    );
  }

  return (
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <div className="text-sm text-white flex items-center gap-1.5">
        {value}
      </div>
    </div>
  );
}

function Card({ title, text }) {
  if (!text) return null;
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h3 className="text-lg font-semibold text-white mb-3">{title}</h3>
      <p className="text-sm text-slate-300 leading-relaxed">{text}</p>
    </div>
  );
}

function Metric({ label, value, highlight }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <p className="text-xs text-slate-400">{label}</p>
      <p
        className={`text-2xl font-semibold mt-1 ${
          highlight ? "text-emerald-400" : "text-white"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
