"use client";

import { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase/firebase";
import { useRouter } from "next/navigation";

export default function EditProfile() {
  const router = useRouter();
  const auth = getAuth();
  const uid = auth.currentUser?.uid;

  const [form, setForm] = useState({
    stage: "",
    foundedYear: "",
    location: "",
    website: "",
    teamSize: "",
    problem: "",
    solution: "",
    users: "",
    monthlyGrowth: "",
    revenue: "",
  });

  useEffect(() => {
    if (!uid) return;

    const fetchProfile = async () => {
      const snap = await getDoc(doc(db, "profile", uid));
      if (snap.exists()) {
        setForm((prev) => ({ ...prev, ...snap.data() }));
      }
    };

    fetchProfile();
  }, [uid]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    await updateDoc(doc(db, "profile", uid), {
      ...form,
      foundedYear: Number(form.foundedYear),
      teamSize: Number(form.teamSize),
      users: Number(form.users),
      monthlyGrowth: Number(form.monthlyGrowth),
      updatedAt: serverTimestamp(),
    });

    router.push("/Entrepreneur/profile");
  };

  return (
    <section className="p-6 md:p-10 max-w-4xl space-y-8">
      <h1 className="text-2xl font-semibold text-white">
        Edit Startup Profile
      </h1>

      {/* STARTUP DETAILS */}
      <Section title="Startup Details">
        <Input
          name="stage"
          label="Stage"
          onChange={handleChange}
          value={form.stage}
        />
        <Input
          name="foundedYear"
          label="Founded Year"
          onChange={handleChange}
          value={form.foundedYear}
        />
        <Input
          name="location"
          label="Location"
          onChange={handleChange}
          value={form.location}
        />
        <Input
          name="teamSize"
          label="Team Size"
          onChange={handleChange}
          value={form.teamSize}
        />
        <Input
          name="website"
          label="Website"
          onChange={handleChange}
          value={form.website}
        />
      </Section>

      {/* PROBLEM & SOLUTION */}
      <Section title="Problem & Solution">
        <Textarea
          name="problem"
          label="Problem"
          onChange={handleChange}
          value={form.problem}
        />
        <Textarea
          name="solution"
          label="Solution"
          onChange={handleChange}
          value={form.solution}
        />
      </Section>

      {/* TRACTION */}
      <Section title="Traction">
        <Input
          name="users"
          label="Users"
          onChange={handleChange}
          value={form.users}
        />
        <Input
          name="monthlyGrowth"
          label="Monthly Growth (%)"
          onChange={handleChange}
          value={form.monthlyGrowth}
        />
        <Input
          name="revenue"
          label="Revenue Status"
          onChange={handleChange}
          value={form.revenue}
        />
      </Section>

      {/* ACTIONS */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => router.back()}
          className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300"
        >
          Cancel
        </button>

        <button
          onClick={handleSave}
          className="px-6 py-2 rounded-lg bg-emerald-500 text-slate-900 font-medium"
        >
          Save Profile
        </button>
      </div>
    </section>
  );
}

/* ---------- REUSABLE UI ---------- */

function Section({ title, children }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      {children}
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="text-xs text-slate-400">{label}</label>
      <input
        {...props}
        className="mt-1 w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-sm text-white"
      />
    </div>
  );
}

function Textarea({ label, ...props }) {
  return (
    <div>
      <label className="text-xs text-slate-400">{label}</label>
      <textarea
        {...props}
        rows={4}
        className="mt-1 w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-sm text-white"
      />
    </div>
  );
}
