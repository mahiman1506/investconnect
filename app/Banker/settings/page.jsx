"use client";

import React from "react";
import {
  User,
  Building2,
  Lock,
  Bell,
  Shield,
  ChevronRight,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

const settingsSections = [
  {
    title: "Profile Settings",
    description: "Manage banker profile and contact details",
    icon: User,
    items: ["Personal Information", "Contact Details"],
  },
  {
    title: "Bank Details",
    description: "Bank profile, branches, and verification",
    icon: Building2,
    items: ["Bank Information", "Branch Management"],
  },
  {
    title: "Security",
    description: "Passwords, two-factor authentication",
    icon: Lock,
    items: ["Change Password", "Two-Factor Authentication"],
  },
  {
    title: "Notifications",
    description: "Email and in-app alerts",
    icon: Bell,
    items: ["Loan Alerts", "Meeting Reminders"],
  },
  {
    title: "Roles & Permissions",
    description: "Control banker access and privileges",
    icon: Shield,
    items: ["User Roles", "Approval Limits"],
  },
];

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-white">Settings</h1>
        <p className="text-sm text-slate-400">
          Manage your account, bank preferences, and security
        </p>
      </div>

      {/* Settings Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {settingsSections.map((section, i) => {
          const Icon = section.icon;
          return (
            <div
              key={i}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 hover:bg-slate-800/40 transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15">
                    <Icon size={22} className="text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white">{section.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {section.description}
                    </p>
                  </div>
                </div>

                <ChevronRight className="text-slate-500" />
              </div>

              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {section.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Preferences */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
        <h3 className="mb-4 text-sm font-medium text-white">
          System Preferences
        </h3>

        <div className="space-y-4">
          {[
            {
              label: "Enable Email Notifications",
              enabled: true,
            },
            {
              label: "Enable Two-Factor Authentication",
              enabled: false,
            },
            {
              label: "Auto-Logout on Inactivity",
              enabled: true,
            },
          ].map((pref, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="text-sm text-slate-300">{pref.label}</span>
              {pref.enabled ? (
                <ToggleRight size={28} className="text-indigo-500" />
              ) : (
                <ToggleLeft size={28} className="text-slate-500" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
