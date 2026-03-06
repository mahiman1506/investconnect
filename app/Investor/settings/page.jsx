"use client";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#060B1F] to-[#030617] px-6 py-6 text-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-slate-400">
          Manage your account preferences and security
        </p>
      </div>

      <div className="space-y-6 max-w-3xl">
        <ProfileSettings />
        <NotificationSettings />
        <SecuritySettings />
        <DangerZone />
      </div>
    </div>
  );
}

function ProfileSettings() {
  return (
    <Section
      title="Profile Information"
      description="Update your personal and professional details"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Full Name" placeholder="Mahiman Investor" />
        <Input label="Email Address" placeholder="investor@email.com" />
        <Input label="Phone Number" placeholder="+91 9XXXXXXXXX" />
        <Input label="Location" placeholder="India" />
      </div>

      <div className="mt-4">
        <button className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-black hover:bg-teal-400">
          Save Changes
        </button>
      </div>
    </Section>
  );
}

function NotificationSettings() {
  return (
    <Section
      title="Notifications"
      description="Choose how you want to be notified"
    >
      <Toggle label="Startup recommendations" />
      <Toggle label="Meeting reminders" />
      <Toggle label="Agreement & document updates" />
      <Toggle label="Platform announcements" />
    </Section>
  );
}

function SecuritySettings() {
  return (
    <Section
      title="Security"
      description="Manage login and security preferences"
    >
      <div className="space-y-3">
        <ActionRow title="Change Password" action="Update" />
        <ActionRow title="Two-Factor Authentication" action="Enable" />
        <ActionRow title="Active Sessions" action="View" />
      </div>
    </Section>
  );
}

function DangerZone() {
  return (
    <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-5">
      <h3 className="text-sm font-semibold text-red-400">Danger Zone</h3>
      <p className="mt-1 text-xs text-red-300">
        These actions are irreversible. Proceed with caution.
      </p>

      <div className="mt-4">
        <button className="rounded-lg border border-red-500 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10">
          Delete Account
        </button>
      </div>
    </div>
  );
}

function Section({ title, description, children }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <h2 className="text-lg font-medium">{title}</h2>
      <p className="mb-4 text-sm text-slate-400">{description}</p>
      {children}
    </div>
  );
}

function Input({ label, placeholder }) {
  return (
    <div>
      <label className="text-xs text-slate-400">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        className="mt-1 w-full rounded-lg border border-white/10 bg-[#0B1025] px-3 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-teal-400"
      />
    </div>
  );
}

function Toggle({ label }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm">{label}</span>
      <input type="checkbox" className="h-4 w-4 accent-teal-500" />
    </div>
  );
}

function ActionRow({ title, action }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3">
      <span className="text-sm">{title}</span>
      <button className="text-sm text-teal-400 hover:underline">
        {action}
      </button>
    </div>
  );
}
