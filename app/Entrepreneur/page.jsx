"use client";

import { getUsers } from "@/lib/firebase/profile/read_server";
import { getAuth } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CreditCard } from "lucide-react";
import LoanApplicationForm from "./components/LoanApplicationForm";

export default function Page() {
  const [profile, setProfile] = useState([]);
  const [loanApplications, setLoanApplications] = useState([]);
  const [showLoanForm, setShowLoanForm] = useState(false);
  const router = useRouter();

  const auth = getAuth();
  const uid = auth.currentUser?.uid;

  useEffect(() => {
    const fetchUser = async () => {
      const data = await getUsers();
      setProfile(data.profile);
    };
    fetchUser();
  }, []);

  useEffect(() => {
    if (uid) {
      fetchLoanApplications();
    }
  }, [uid]);

  const fetchLoanApplications = async () => {
    try {
      const response = await fetch(`/api/loans?entrepreneurId=${uid}`);
      const data = await response.json();
      setLoanApplications(data.data || []);
    } catch (error) {
      console.error("Error fetching loan applications:", error);
    }
  };

  const currentProfile = profile.find((p) => p.id === uid);
  const startupProfile = currentProfile;

  return (
    <section className="p-6 md:p-10 space-y-10 bg-slate-950 text-white min-h-screen">
      {/* PAGE TITLE */}
      <div>
        <h1 className="text-3xl font-bold">Entrepreneur Dashboard</h1>
        <p className="text-slate-400 text-sm">
          Overview of your startup performance & investor activity
        </p>
      </div>

      {/* 1. DASHBOARD OVERVIEW */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">At a Glance</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <DashboardCard title="Interested Investors" value="12" />
          <DashboardCard title="Active Conversations" value="5" />
          <DashboardCard title="Profile Completion" value="85%" />
          <DashboardCard title="Pitch Views" value="143" />
          <DashboardCard title="Shortlisted" value="3" />
          <DashboardCard title="Funding Raised" value="₹25L / ₹1Cr" />
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          <ActionButton text="Edit Pitch" />
          <ActionButton text="Upload Pitch Deck" />
          <ActionButton text="Update Funding Ask" />
          <ActionButton
            text="Complete Profile"
            onClick={() => router.push("/Entrepreneur/profile/edit")}
          />
          <ActionButton
            text="Apply for Bank Loan"
            onClick={() => setShowLoanForm(true)}
            icon={<CreditCard size={18} />}
          />
        </div>
      </section>

      {/* 2. STARTUP PROFILE SUMMARY */}
      <section className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <h3 className="card-title">Startup Profile</h3>

          <ProfileRow
            label="Startup Name"
            value={
              <span className="flex items-center gap-1.5">
                {startupProfile?.startupName}

                <img
                  src="/icons/verified green.png"
                  alt="Verified icon"
                  title="Verification badge (visual test)"
                  className="h-5 w-5"
                />
              </span>
            }
          />
          <ProfileRow label="Industry" value={startupProfile?.industry} />
          <ProfileRow label="Stage" value={startupProfile?.stage} />
          <ProfileRow label="Founded" value={startupProfile?.foundedYear} />
          <ProfileRow label="Location" value={startupProfile?.location} />
          <ProfileRow label="Team Size" value={startupProfile?.teamSize} />
        </Card>

        <Card>
          <h3 className="card-title">Pitch Snapshot</h3>

          <p className="text-sm text-slate-300 mb-3">
            AI-powered platform connecting verified investors with high-quality
            startups.
          </p>

          <ul className="text-sm text-slate-400 space-y-1">
            <li>• Solves investor-founder trust gap</li>
            <li>• Smart matchmaking</li>
            <li>• Verified ecosystem</li>
          </ul>

          <div className="mt-4">
            <StatusBadge status="Verified" />
          </div>
        </Card>
      </section>

      {/* 3. FUNDING DETAILS */}
      <section className="grid md:grid-cols-2 gap-6">
        <Card>
          <h3 className="card-title">Funding Ask</h3>
          <ProfileRow label="Required" value="₹1 Cr" />
          <ProfileRow label="Equity Offered" value="10%" />
          <ProfileRow label="Valuation" value="₹10 Cr" />
          <ProfileRow label="Use of Funds" value="Tech, Marketing, Hiring" />
        </Card>

        <Card>
          <h3 className="card-title">Financial Snapshot</h3>
          <ProfileRow label="Revenue" value="₹3L / month" />
          <ProfileRow label="Burn Rate" value="₹1.2L / month" />
          <ProfileRow label="Runway" value="8 months" />
          <ProfileRow label="Previous Funding" value="Bootstrapped" />
        </Card>
      </section>

      {/* 4. LOAN APPLICATIONS */}
      {loanApplications.length > 0 && (
        <Card>
          <h3 className="card-title">Bank Loan Applications</h3>

          {loanApplications.map((loan) => (
            <div
              key={loan.id}
              className="flex justify-between items-center py-3 border-b border-slate-800 last:border-b-0"
            >
              <div>
                <p className="font-medium">
                  ₹{Number(loan.loanAmount).toLocaleString()}
                </p>
                <p className="text-xs text-slate-400">
                  {loan.loanType} • {loan.purpose}
                </p>
              </div>
              <StatusBadge
                status={loan.status}
                type={loan.status === "Approved" ? "success" : "pending"}
              />
            </div>
          ))}
        </Card>
      )}

      {/* 5. PITCH & DOCUMENTS */}
      <Card>
        <h3 className="card-title">Pitch & Documents</h3>

        <DocumentRow name="Pitch Deck" views={42} downloads={18} />
        <DocumentRow name="Business Plan" views={21} downloads={6} />
        <DocumentRow name="Financial Model" views={15} downloads={4} />
      </Card>

      {/* 6. INVESTOR INTEREST */}
      <Card>
        <h3 className="card-title">Investor Interest</h3>

        <InvestorRow
          name="Rohit Mehta"
          type="Angel"
          industry="FinTech"
          budget="₹50L–₹1Cr"
          status="Interested"
        />

        <InvestorRow
          name="Alpha Ventures"
          type="VC"
          industry="SaaS"
          budget="₹2Cr+"
          status="Shortlisted"
        />
      </Card>

      {/* 7. VERIFICATION */}
      <Card>
        <h3 className="card-title">Verification & Trust</h3>

        <VerifyItem label="Email Verified" />
        <VerifyItem label="Phone Verified" />
        <VerifyItem label="Startup Documents" pending />
      </Card>

      {/* Loan Application Modal */}
      {showLoanForm && (
        <LoanApplicationForm
          entrepreneurId={uid}
          startupId={currentProfile?.id}
          startupName={startupProfile?.startupName || "Your Startup"}
          onClose={() => setShowLoanForm(false)}
          onSubmit={() => {
            fetchLoanApplications();
            setShowLoanForm(false);
          }}
        />
      )}
    </section>
  );
}

/* ------------------ SMALL UI HELPERS ------------------ */

function DashboardCard({ title, value }) {
  return (
    <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
      <p className="text-xs text-slate-400">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
    </div>
  );
}

function ActionButton({ text, onClick, icon }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition flex items-center gap-2"
    >
      {icon}
      {text}
    </button>
  );
}

function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-xl bg-slate-900 border border-slate-800 p-6 ${className}`}
    >
      {children}
    </div>
  );
}

function ProfileRow({ label, value }) {
  return (
    <div className="flex justify-between text-sm py-1">
      <span className="text-slate-400">{label}</span>
      <span className="text-slate-200">{value}</span>
    </div>
  );
}

function StatusBadge({ status, type = "default" }) {
  let bgColor = "bg-yellow-500/15";
  let textColor = "text-yellow-400";
  let borderColor = "border-yellow-500/30";

  if (type === "success" || status === "Approved") {
    bgColor = "bg-emerald-500/15";
    textColor = "text-emerald-400";
    borderColor = "border-emerald-500/30";
  } else if (status === "Rejected") {
    bgColor = "bg-red-500/15";
    textColor = "text-red-400";
    borderColor = "border-red-500/30";
  }

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs ${bgColor} ${textColor} border ${borderColor}`}
    >
      {status}
    </span>
  );
}

function DocumentRow({ name, views, downloads }) {
  return (
    <div className="flex justify-between text-sm py-2 border-b border-slate-800">
      <span>{name}</span>
      <span className="text-slate-400">
        {views} views · {downloads} downloads
      </span>
    </div>
  );
}

function InvestorRow({ name, type, industry, budget, status }) {
  return (
    <div className="flex justify-between items-center py-3 border-b border-slate-800">
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-xs text-slate-400">
          {type} · {industry} · {budget}
        </p>
      </div>
      <StatusBadge status={status} />
    </div>
  );
}

function VerifyItem({ label, pending }) {
  return (
    <div className="flex justify-between text-sm py-1">
      <span>{label}</span>
      <span className={pending ? "text-yellow-400" : "text-emerald-400"}>
        {pending ? "Pending" : "Verified"}
      </span>
    </div>
  );
}
