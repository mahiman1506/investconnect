import { Bell, Settings, ShieldCheck } from "lucide-react";

export default function Page() {
  return (
    <section className="p-6 md:p-10 space-y-6 bg-slate-950 text-white min-h-screen">
      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900/60">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-slate-400 text-sm">
          Control your entrepreneur account preferences
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-2/3 space-y-6">
          <div className="border border-slate-800 rounded-xl p-6 bg-slate-900">
            <h2 className="text-lg font-bold mb-4 inline-flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notification Preferences
            </h2>

            <div className="space-y-4 text-sm text-slate-400">
              <div className="flex justify-between">
                <span>Email Alerts</span>
                <input type="checkbox" />
              </div>
              <div className="flex justify-between">
                <span>SMS Alerts</span>
                <input type="checkbox" />
              </div>
            </div>
          </div>

          <div className="border border-slate-800 rounded-xl p-6 bg-slate-900">
            <h2 className="text-lg font-bold mb-4 inline-flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Appearance
            </h2>

            <div className="space-y-2 text-sm text-slate-400">
              <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
                <option>Dark Theme</option>
                <option>Light Theme</option>
              </select>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/3 border border-slate-800 rounded-xl p-6 bg-slate-900">
          <h2 className="text-lg font-bold mb-4 inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            Security
          </h2>

          <div className="space-y-3 text-sm text-slate-400">
            <button className="w-full px-3 py-2 border border-emerald-500 rounded-lg hover:bg-slate-950 transition text-xs">
              Change Password
            </button>
            <button className="w-full px-3 py-2 border border-cyan-500 rounded-lg hover:bg-slate-950 transition text-xs">
              Manage Sessions
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
