"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How do I approve a loan request?",
    answer:
      "Go to Loan Requests, review borrower details, and click Approve after verification.",
  },
  {
    question: "How are disbursements processed?",
    answer:
      "Disbursements are initiated after agreement signing and processed via NEFT/RTGS.",
  },
  {
    question: "How can I reset my password?",
    answer: "Navigate to Settings → Security → Change Password.",
  },
  {
    question: "Where can I download reports?",
    answer:
      "Reports can be downloaded from the Reports section in PDF or Excel format.",
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-white">FAQs</h1>
        <p className="text-sm text-slate-400">
          Common questions answered for quick help
        </p>
      </div>

      {/* FAQ List */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 divide-y divide-slate-800">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="p-5 cursor-pointer hover:bg-slate-800/40"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-white">{faq.question}</h3>
              <ChevronDown
                size={18}
                className={`text-slate-400 transition ${
                  openIndex === i ? "rotate-180" : ""
                }`}
              />
            </div>

            {openIndex === i && (
              <p className="mt-3 text-sm text-slate-400">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
