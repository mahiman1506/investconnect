"use client";

import { User, Bell, Shield, Lock, LogOut } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-white">Settings</h1>
        <p className="text-slate-400 text-sm">
          Manage your account and platform preferences
        </p>
      </div>

      {/* Profile Settings */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-6">
        <div className="flex items-center gap-3">
          <User className="h-5 w-5 text-indigo-400" />
          <h2 className="text-lg font-semibold text-white">Profile Settings</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-slate-400">Full Name</label>
            <input
              defaultValue="Mahiman Business Advisor"
              className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="text-sm text-slate-400">Email Address</label>
            <input
              defaultValue="advisor@investconnect.com"
              disabled
              className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-2 text-sm text-slate-400"
            />
          </div>

          <div>
            <label className="text-sm text-slate-400">Timezone</label>
            <select className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-2 text-sm text-white">
              <option>Asia/Kolkata</option>
              <option>UTC</option>
              <option>US/Eastern</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-slate-400">Language</label>
            <select className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-2 text-sm text-white">
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>
        </div>
      </section>

      {/* Notification Settings */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-6">
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5 text-indigo-400" />
          <h2 className="text-lg font-semibold text-white">Notifications</h2>
        </div>

        <div className="space-y-4">
          {[
            "New meeting scheduled",
            "Document uploaded",
            "Session reminders",
            "Report generated",
          ].map((label, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="text-sm text-slate-300">{label}</span>
              <input
                type="checkbox"
                defaultChecked
                className="h-5 w-5 accent-indigo-600"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Security Settings */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-6">
        <div className="flex items-center gap-3">
          <Shield className="h-5 w-5 text-indigo-400" />
          <h2 className="text-lg font-semibold text-white">Security</h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm text-white">Change Password</p>
            <p className="text-xs text-slate-400">
              Update your account password regularly
            </p>
          </div>
          <button className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-white hover:border-indigo-500">
            Update Password
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm text-white">Two-Factor Authentication</p>
            <p className="text-xs text-slate-400">
              Add extra security to your account
            </p>
          </div>
          <button className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-white hover:border-indigo-500">
            Enable 2FA
          </button>
        </div>
      </section>

      {/* Danger Zone */}
      <section className="rounded-2xl border border-red-900/40 bg-red-950/30 p-6 space-y-6">
        <div className="flex items-center gap-3">
          <Lock className="h-5 w-5 text-red-400" />
          <h2 className="text-lg font-semibold text-red-400">Danger Zone</h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm text-white">Sign out from all devices</p>
            <p className="text-xs text-slate-400">
              Immediately log out from every active session
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-500">
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </section>
    </div>
  );
}
