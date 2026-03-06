"use client";

import React, { useState } from "react";
import {
  HelpCircle,
  BookOpen,
  MessageSquare,
  Mail,
  Phone,
  ChevronRight,
} from "lucide-react";

import KnowledgeBase from "../components/KnowledgeBase";
import FAQs from "../components/FAQs";

const helpCards = [
  {
    title: "Knowledge Base",
    description: "Guides, documentation, and tutorials",
    icon: BookOpen,
    action: "Browse Articles",
  },
  {
    title: "FAQs",
    description: "Common questions answered",
    icon: HelpCircle,
    action: "View FAQs",
  },
  {
    title: "Live Chat",
    description: "Chat with InvestConnect support",
    icon: MessageSquare,
    action: "Start Chat",
  },
];

const previewFaqs = [
  {
    q: "How do I approve a loan request?",
    a: "Go to Loan Requests, review borrower details, and click Approve after verification.",
  },
  {
    q: "How are disbursements processed?",
    a: "Disbursements are initiated after agreement signing and are processed via NEFT/RTGS.",
  },
  {
    q: "How can I reset my password?",
    a: "Navigate to Settings → Security → Change Password.",
  },
];

export default function HelpPage() {
  const [view, setView] = useState("home"); // home | kb | faqs

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-white">Help & Support</h1>
        <p className="text-sm text-slate-400">
          Find answers or contact InvestConnect support
        </p>
      </div>

      {/* ================= HOME ================= */}
      {view === "home" && (
        <>
          {/* Quick Help Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {helpCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 hover:bg-slate-800/40 transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15">
                        <Icon size={22} className="text-indigo-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white">{card.title}</h3>
                        <p className="mt-1 text-sm text-slate-400">
                          {card.description}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="text-slate-500" />
                  </div>

                  <button
                    onClick={() => {
                      if (card.title === "Knowledge Base") setView("kb");
                      if (card.title === "FAQs") setView("faqs");
                    }}
                    className="mt-4 w-full rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white hover:bg-indigo-500"
                  >
                    {card.action}
                  </button>
                </div>
              );
            })}
          </div>

          {/* FAQ Preview */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h3 className="mb-4 text-sm font-medium text-white">
              Frequently Asked Questions
            </h3>

            <div className="space-y-4">
              {previewFaqs.map((faq, i) => (
                <div key={i}>
                  <p className="font-medium text-white">{faq.q}</p>
                  <p className="mt-1 text-sm text-slate-400">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Support */}
          <div className="rounded-2xl border border-slate-800 bg-linear-to-br from-slate-900 to-slate-950 p-5">
            <h3 className="mb-3 text-sm font-medium text-white">
              Contact Support
            </h3>

            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-indigo-400" />
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=support@investconnect.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-400"
                >
                  support@investconnect.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={16} className="text-indigo-400" />
                <a
                  href="https://wa.me/919898318064?text=Hello%20InvestConnect%20Support%2C%20I%20need%20help%20regarding%20my%20loan."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-400"
                >
                  +91 1800 000 1234
                </a>
              </div>

              <div className="text-xs text-slate-500">
                Support hours: Mon–Fri, 9:00 AM – 6:00 PM
              </div>
            </div>
          </div>
        </>
      )}

      {/* ================= KNOWLEDGE BASE ================= */}
      {view === "kb" && (
        <div className="space-y-6">
          <button
            onClick={() => setView("home")}
            className="text-sm text-indigo-400 hover:underline"
          >
            ← Back to Help
          </button>
          <KnowledgeBase />
        </div>
      )}

      {/* ================= FAQ PAGE ================= */}
      {view === "faqs" && (
        <div className="space-y-6">
          <button
            onClick={() => setView("home")}
            className="text-sm text-indigo-400 hover:underline"
          >
            ← Back to Help
          </button>
          <FAQs />
        </div>
      )}
    </div>
  );
}
