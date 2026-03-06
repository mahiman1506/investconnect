"use client";

import {
  Search,
  HelpCircle,
  BookOpen,
  MessageSquare,
  Mail,
  FileText,
  ArrowUpRight,
} from "lucide-react";

const faqs = [
  {
    q: "How do I schedule an advisory session?",
    a: "Go to Meetings or Advisory Sessions and click “Schedule / New Session”. Select the startup, client, and time slot.",
  },
  {
    q: "How can I upload or review documents?",
    a: "Open the Documents page, click Upload Document, and assign it to a startup or client.",
  },
  {
    q: "Where can I download reports?",
    a: "Reports can be accessed and downloaded from the Reports page under each startup.",
  },
];

export default function HelpPage() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-white">Help & Support</h1>
        <p className="text-slate-400 text-sm">
          Find answers or get in touch with support
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          placeholder="Search help articles, topics..."
          className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      {/* Quick Help Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: "Getting Started",
            desc: "Learn how to use the advisor dashboard",
            icon: BookOpen,
          },
          {
            title: "Common Issues",
            desc: "Troubleshooting and FAQs",
            icon: HelpCircle,
          },
          {
            title: "Contact Support",
            desc: "Reach out to our support team",
            icon: MessageSquare,
          },
        ].map((item, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:border-indigo-500 transition"
          >
            <item.icon className="h-6 w-6 text-indigo-400" />
            <h3 className="mt-4 text-lg font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-slate-400">{item.desc}</p>
            <button className="mt-4 inline-flex items-center gap-1 text-sm text-indigo-400 hover:text-indigo-300">
              Learn more <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* FAQs */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-6">
        <h2 className="text-lg font-semibold text-white">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-800 bg-slate-800/40 p-4"
            >
              <p className="text-white font-medium">{faq.q}</p>
              <p className="mt-1 text-sm text-slate-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Support Channels */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-6">
        <h2 className="text-lg font-semibold text-white">Support Channels</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex items-start gap-4">
            <Mail className="h-5 w-5 text-indigo-400" />
            <div>
              <p className="text-white font-medium">Email Support</p>
              <p className="text-sm text-slate-400">
                support@investconnect.com
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <FileText className="h-5 w-5 text-indigo-400" />
            <div>
              <p className="text-white font-medium">Documentation</p>
              <p className="text-sm text-slate-400">
                View detailed platform guides
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
