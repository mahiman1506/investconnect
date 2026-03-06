"use client";

import Header from "./components/Header";

import Link from "next/link";
import Loading from "./loading";
import { ArrowRight } from "lucide-react";
import HeroSection from "./components/Hero";
import { useAuth } from "@/context/AuthContext";

export default function Home() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0A0F1F] flex flex-col items-center justify-center gap-2">
        <Loading />
        <p className="text-white text-2xl">Loading</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0A0F1F] text-white">
      <Header />

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="relative px-6 md:px-14 py-6 overflow-hidden">
        <HeroSection />

        {/* Glow background */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/20 blur-[140px] rounded-full"></div>
      </section>

      {/* ---------------- STATS ---------------- */}
      <section className="px-6 md:px-14 py-16 bg-[#0F1629] text-center">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {[
            ["50K+", "Active Investors"],
            ["$120M+", "Managed Transactions"],
            ["98%", "Client Satisfaction"],
          ].map(([num, label], i) => (
            <div key={i}>
              <h2 className="text-4xl font-bold">{num}</h2>
              <p className="text-gray-400 mt-2">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- FEATURES ---------------- */}
      <section className="px-6 md:px-14 py-24">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Why Choose InvestConnect?
          </h2>
          <p className="mt-4 text-gray-400">
            Smarter insights. Better decisions. Powerful tools.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mt-14">
          {[
            [
              "📊",
              "Smart Insights",
              "AI-powered market insights and personalized investment suggestions.",
            ],
            [
              "🛡️",
              "Secure Investing",
              "Bank-grade security with encrypted asset management.",
            ],
            [
              "🌍",
              "Global Access",
              "Invest across industries, countries, and diverse asset classes.",
            ],
          ].map(([icon, title, desc], i) => (
            <div
              key={i}
              className="p-8 bg-[#101828] border border-gray-800 hover:border-gray-600 rounded-2xl transition"
            >
              <div className="text-4xl">{icon}</div>
              <h3 className="text-xl font-semibold mt-4">{title}</h3>
              <p className="mt-2 text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- OPPORTUNITIES SECTION ---------------- */}
      <section className="px-6 md:px-14 py-24 bg-[#0F1629]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Investment Opportunities
          </h2>
          <p className="mt-4 text-gray-400">
            Explore high-growth, diversified choices.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mt-14">
          {[
            ["Tech Startup Funds", "High-growth innovation.", "Low Risk"],
            ["Real Estate Fractional", "Earn passive income.", "Medium Risk"],
            ["Green Energy Funds", "Support sustainability.", "Low Risk"],
            [
              "Global Index Portfolios",
              "Balanced & diversified.",
              "Very Low Risk",
            ],
          ].map(([title, desc, risk], i) => (
            <div
              key={i}
              className="p-6 bg-[#101828] border border-gray-800 rounded-2xl hover:border-gray-600 transition"
            >
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-gray-400">{desc}</p>

              <span className="mt-4 inline-block text-xs px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-600">
                {risk}
              </span>

              <button className="mt-6 w-full py-2 border border-gray-700 rounded-xl hover:border-gray-400 transition">
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="px-6 md:px-14 py-24">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold">What Our Users Say</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mt-14">
          {[
            [
              "Priya • Bengaluru",
              "“InvestConnect helped me diversify with confidence.”",
            ],
            ["Arjun • Delhi", "“The best platform for new investors!”"],
            [
              "Mehul • Mumbai",
              "“Clean UI, powerful insights, and great support.”",
            ],
          ].map(([name, quote], i) => (
            <div
              key={i}
              className="bg-[#101828] p-8 rounded-2xl border border-gray-800"
            >
              <p className="text-gray-300 italic">
                “{quote.replace(/“|”/g, "")}”
              </p>
              <p className="mt-4 text-sm text-gray-500">{name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="px-6 md:px-14 py-20 bg-[#0F1629] border-t border-gray-800">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="font-semibold text-lg">InvestConnect</h3>
            <p className="text-gray-400 mt-3">
              Empowering smarter investments for everyone.
            </p>
          </div>

          {[
            ["Company", ["About", "Careers", "Contact"]],
            ["Products", ["Investments", "Portfolio", "Reports"]],
            ["Support", ["Help Center", "Privacy Policy", "Terms of Use"]],
          ].map(([title, links], i) => (
            <div key={i} className="space-y-3">
              <h3 className="font-semibold text-gray-200 tracking-wide text-lg">
                {title}
              </h3>

              <ul className="space-y-2">
                {links.map((l, j) => (
                  <li key={j}>
                    <Link
                      href="/"
                      className="text-gray-400 hover:text-white transition-colors duration-200 block cursor-pointer"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-16 text-center text-gray-500 text-sm">
          © 2025 InvestConnect — All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}
