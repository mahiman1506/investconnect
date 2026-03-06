"use client";

import { useState } from "react";
import { LifeBuoy, FileText, MessageCircle, Mail } from "lucide-react";

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#060B1F] to-[#030617] px-6 py-6 text-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Help & Support</h1>
        <p className="text-sm text-slate-400">
          Find answers, guides, and support for using InvestConnect
        </p>
      </div>

      <div className="max-w-4xl space-y-8">
        <QuickHelp />
        <FAQs />
        <ContactSupport />
      </div>
    </div>
  );
}

function QuickHelp() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <HelpCard
        icon={<FileText size={20} />}
        title="Getting Started"
        description="Learn how to discover startups and invest"
      />
      <HelpCard
        icon={<LifeBuoy size={20} />}
        title="Investments & Returns"
        description="Understand portfolio, IRR, and exits"
      />
      <HelpCard
        icon={<MessageCircle size={20} />}
        title="Meetings & Messaging"
        description="Schedule calls and communicate with founders"
      />
    </div>
  );
}

function HelpCard({ icon, title, description }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-teal-400/40">
      <div className="mb-3 text-teal-400">{icon}</div>
      <h3 className="text-sm font-medium">{title}</h3>
      <p className="mt-1 text-sm text-slate-400">{description}</p>
    </div>
  );
}

function FAQs() {
  const faqs = [
    {
      q: "How do I invest in a startup?",
      a: "Browse startups on the Discover page, shortlist them, schedule meetings, and complete agreements once you decide to invest.",
    },
    {
      q: "How are startups verified?",
      a: "Startups go through document verification, founder checks, and internal review before being marked as verified.",
    },
    {
      q: "Where can I see my returns?",
      a: "All active and exited investments are visible on the Investments page, including current value and performance metrics.",
    },
    {
      q: "How do I sign agreements?",
      a: "Go to the Agreements page, review pending agreements, and sign digitally using the provided signing flow.",
    },
  ];

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <h2 className="mb-4 text-lg font-medium">Frequently Asked Questions</h2>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <FAQItem key={index} faq={faq} />
        ))}
      </div>
    </div>
  );
}

function FAQItem({ faq }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-white/10">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm"
      >
        <span>{faq.q}</span>
        <span className="text-slate-400">{open ? "−" : "+"}</span>
      </button>

      {open && <div className="px-4 pb-4 text-sm text-slate-400">{faq.a}</div>}
    </div>
  );
}

function ContactSupport() {
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  return (
    <>
      {/* Card */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-lg font-medium">Need More Help?</h2>
        <p className="mt-1 text-sm text-slate-400">
          Our support team is here to help you.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-black hover:bg-teal-400"
          >
            <MessageCircle size={16} />
            Contact Support
          </button>

          <button
            onClick={() =>
              window.open(
                "https://mail.google.com/mail/?view=cm&fs=1&to=support@investconnect.com",
                "_blank"
              )
            }
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-teal-400"
          >
            <Mail size={16} />
            support@investconnect.com
          </button>
        </div>
      </div>

      {/* Popup Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-[#0B1025] p-6 text-white shadow-xl">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Contact Support</h3>
              <button
                onClick={() => {
                  setOpen(false);
                  setSuccess(false);
                }}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            {success ? (
              /* ✅ Success Message */
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="mb-3 flex justify-center">
                  <SuccessCheck />
                </div>
                <h3 className="text-lg font-semibold">
                  Message Sent Successfully
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Our support team will get back to you shortly.
                </p>
              </div>
            ) : (
              /* 📝 Form */
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400">Subject</label>
                  <input
                    type="text"
                    placeholder="Enter subject"
                    className="mt-1 w-full rounded-lg border border-white/10 bg-[#060B1F] px-3 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-teal-400"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Describe your issue"
                    className="mt-1 w-full rounded-lg border border-white/10 bg-[#060B1F] px-3 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-teal-400"
                  />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-teal-400"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setSuccess(true);
                      setTimeout(() => {
                        setSuccess(false);
                        setOpen(false);
                      }, 10000);
                    }}
                    className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-black hover:bg-teal-400"
                  >
                    Send
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function SuccessCheck() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="success-root h-40 w-40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer ring */}
      <circle cx="100" cy="100" r="64" className="ring-outer" />

      {/* Inner circle */}
      <circle cx="100" cy="100" r="56" className="ring-inner" />

      {/* Checkmark */}
      <path d="M72 104 L92 122 L132 82" className="checkmark" />
    </svg>
  );
}
