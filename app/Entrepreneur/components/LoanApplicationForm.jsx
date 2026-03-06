"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function LoanApplicationForm({
  entrepreneurId,
  startupId,
  startupName,
  onSubmit,
  onClose,
}) {
  const [formData, setFormData] = useState({
    loanAmount: "",
    tenure: "",
    purpose: "Business Expansion",
    loanType: "Term Loan",
    interestRate: "",
    industry: "",
    revenue: "",
    collateral: "",
    documents: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const payload = {
        entrepreneurId,
        startupId,
        startupName,
        ...formData,
      };

      const response = await fetch("/api/loans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit loan application");
      }

      setSuccess("Loan application submitted successfully!");
      setFormData({
        loanAmount: "",
        tenure: "",
        purpose: "Business Expansion",
        loanType: "Term Loan",
        interestRate: "",
        industry: "",
        revenue: "",
        collateral: "",
        documents: "",
      });

      if (onSubmit) {
        onSubmit(data);
      }

      setTimeout(() => {
        if (onClose) onClose();
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-2xl border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-slate-900 border-b border-slate-700 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Apply for Bank Loan</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-900/20 border border-red-500/50 text-red-200 p-4 rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-900/20 border border-green-500/50 text-green-200 p-4 rounded-lg">
              {success}
            </div>
          )}

          {/* Startup Info (Read-only) */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Startup Name
            </label>
            <input
              type="text"
              value={startupName}
              disabled
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-slate-400 cursor-not-allowed"
            />
          </div>

          {/* Loan Amount */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Loan Amount Required (₹) *
            </label>
            <input
              type="number"
              name="loanAmount"
              value={formData.loanAmount}
              onChange={handleChange}
              placeholder="e.g., 1000000"
              required
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-teal-500 focus:outline-none"
            />
          </div>

          {/* Tenure */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Tenure (Months) *
              </label>
              <input
                type="number"
                name="tenure"
                value={formData.tenure}
                onChange={handleChange}
                placeholder="e.g., 36"
                required
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Expected Interest Rate (%) *
              </label>
              <input
                type="number"
                name="interestRate"
                value={formData.interestRate}
                onChange={handleChange}
                placeholder="e.g., 12.5"
                step="0.1"
                required
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-teal-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Loan Type */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Loan Type
              </label>
              <select
                name="loanType"
                value={formData.loanType}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white focus:border-teal-500 focus:outline-none"
              >
                <option value="Term Loan">Term Loan</option>
                <option value="Working Capital">Working Capital</option>
                <option value="Equipment Loan">Equipment Loan</option>
                <option value="Line of Credit">Line of Credit</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Loan Purpose
              </label>
              <select
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white focus:border-teal-500 focus:outline-none"
              >
                <option value="Business Expansion">Business Expansion</option>
                <option value="Equipment Purchase">Equipment Purchase</option>
                <option value="Working Capital">Working Capital</option>
                <option value="Debt Consolidation">Debt Consolidation</option>
                <option value="R&D">R&D</option>
              </select>
            </div>
          </div>

          {/* Industry & Revenue */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Industry
              </label>
              <input
                type="text"
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                placeholder="e.g., FinTech"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Annual Revenue (₹)
              </label>
              <input
                type="number"
                name="revenue"
                value={formData.revenue}
                onChange={handleChange}
                placeholder="e.g., 5000000"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-teal-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Collateral */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Collateral Details
            </label>
            <textarea
              name="collateral"
              value={formData.collateral}
              onChange={handleChange}
              placeholder="Describe any collateral you can offer..."
              rows="3"
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-teal-500 focus:outline-none resize-none"
            />
          </div>

          {/* Documents */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Required Documents
            </label>
            <textarea
              name="documents"
              value={formData.documents}
              onChange={handleChange}
              placeholder="List documents you'll provide (e.g., Bank statements, Tax returns, etc.)"
              rows="3"
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-teal-500 focus:outline-none resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-2 rounded-lg border border-slate-600 text-white hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-2 rounded-lg bg-teal-500 text-black font-medium hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
