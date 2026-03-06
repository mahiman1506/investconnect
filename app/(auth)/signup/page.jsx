"use client";

import { auth, db } from "@/lib/firebase/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { sendVerificationEmail } from "@/lib/email/sendgrid";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { states, cities } from "@/data/india";
import InvestorFields from "./components/InvestorForm";
import EntrepreneurFields from "./components/EntrepreneurForm";
import AdvisorFields from "./components/AdvisorForm";
import BankerFields from "./components/BankerForm";

export default function SignupPage() {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [profession, setProfession] = useState("");
  const [country] = useState("India");
  const [stateName, setStateName] = useState("");
  const [cityName, setCityName] = useState("");
  const [filteredStates, setFilteredStates] = useState(states);
  const [filteredCities, setFilteredCities] = useState([]);

  const [investorType, setInvestorType] = useState("");
  const [budgetRange, setBudgetRange] = useState("");
  const [industries, setIndustries] = useState([]);
  const [experienceYears, setExperienceYears] = useState("");
  const [experienceStartups, setExperienceStartups] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [documents, setDocuments] = useState([]);

  const [startupName, setStartupName] = useState("");
  const [industry, setIndustry] = useState("");
  const [stage, setStage] = useState("");
  const [pitchSummary, setPitchSummary] = useState("");
  const [problem, setProblem] = useState("");
  const [targetMarket, setTargetMarket] = useState("");
  const [investmentAmount, setInvestmentAmount] = useState("");
  const [equityOffered, setEquityOffered] = useState("");
  const [revenue, setRevenue] = useState("");
  const [pitchDeck, setPitchDeck] = useState(null);

  const [bankName, setBankName] = useState("");
  const [branchLocation, setBranchLocation] = useState("");
  const [designation, setDesignation] = useState("");
  const [loanServices, setLoanServices] = useState([]);
  const [minTurnover, setMinTurnover] = useState("");
  const [requiredDocs, setRequiredDocs] = useState("");

  const [advisorType, setAdvisorType] = useState("");
  const [firmName, setFirmName] = useState("");
  const [expertise, setExpertise] = useState([]);
  const [services, setServices] = useState([]);
  const [portfolio, setPortfolio] = useState(null);

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const router = useRouter();

  const handleStateSearch = (value) => {
    setStateName(value);

    const result = states.filter((s) =>
      s.toLowerCase().includes(value.toLowerCase()),
    );

    setFilteredStates(result);

    // reset city when state changes
    setCityName("");
    setFilteredCities([]);
  };

  const handleCityLoad = (stateSelected) => {
    setStateName(stateSelected);

    if (cities[stateSelected]) {
      setFilteredCities(cities[stateSelected]);
    } else {
      setFilteredCities([]);
    }

    setCityName("");
  };

  const buildProfileData = () => {
    if (profession === "Investor") {
      return {
        investorType,
        budgetRange,
        industries,
        experienceYears,
        experienceStartups,
        linkedin,
        documents,
      };
    }

    if (profession === "Entrepreneur") {
      return {
        startupName,
        industry,
        stage,
        pitchSummary,
        problem,
        targetMarket,
        investmentAmount,
        equityOffered,
        revenue,
        pitchDeck,
      };
    }

    if (profession === "Banker") {
      return {
        bankName,
        branchLocation,
        designation,
        experienceYears,
        loanServices,
        minTurnover,
        requiredDocs,
      };
    }

    if (profession === "Business Advisor") {
      return {
        advisorType,
        firmName,
        expertise,
        services,
        portfolio,
        linkedin,
      };
    }

    return {};
  };

  const handelSignUp = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (password !== confirmPassword) {
      setErrorMsg("Password and Confirm Password do not match");
      return;
    }

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      await updateProfile(userCredential.user, { displayName: name });

      // STORE BASIC USER
      await setDoc(doc(db, "user", userCredential.user.uid), {
        name,
        email,
        role: profession,
        createdAt: new Date().toISOString(),
        emailVerified: false,
      });

      // STORE PROFILE DATA
      const profileData = buildProfileData();

      await setDoc(doc(db, "profile", userCredential.user.uid), {
        role: profession,
        ...profileData,
        updatedAt: new Date().toISOString(),
      });

      // Send email verification using Firebase
      try {
        await sendVerificationEmail(userCredential.user);
      } catch (emailError) {
        console.error("Failed to send verification email:", emailError);
      }

      setSuccessMsg(
        "Account created! Please check your email to verify your account...",
      );

      // Redirect to email verification page
      setTimeout(() => router.push("/verify-email"), 2000);
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setErrorMsg("You are already registered. Please go login.");
      } else {
        setErrorMsg(error.message);
      }
    }

    setLoading(false);
  };

  const handleProfessionSelect = (value) => {
    setProfession(value);
  };

  // Show redirecting component while navigating
  if (successMsg) {
    const RedirectingComponent =
      require("@/components/RedirectingComponent").default;
    return <RedirectingComponent role={profession} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="min-h-screen flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-slate-900/70 border border-slate-800 rounded-3xl shadow-xl shadow-black/40 overflow-hidden backdrop-blur">
          {/* LEFT SECTION: Signup Form */}
          <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            {/* Logo */}
            <div className="mb-8">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center">
                  <span className="text-emerald-400 font-semibold text-lg">
                    IC
                  </span>
                </div>
                <span className="font-semibold text-xl tracking-tight">
                  InvestConnect
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-400">
                Create your InvestConnect account and start your financial
                journey.
              </p>
            </div>

            {/* Heading */}
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Create an account 🚀
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Join thousands of investors using InvestConnect.
              </p>
            </div>

            {/* Signup Form */}
            <form id="signupForm" onSubmit={handelSignUp} className="space-y-5">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Carter"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2.5 text-sm 
      outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 transition"
                />
              </div>
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2.5 text-sm 
      outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 transition"
                />
              </div>
              {/* Phone Number */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+91 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2.5 text-sm 
      outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 transition"
                />
              </div>
              {/* Country */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">
                  Country
                </label>

                <input
                  type="text"
                  value={country}
                  readOnly
                  className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2.5 
    text-sm outline-none focus:border-emerald-500 focus:ring-2 
    focus:ring-emerald-500/40 transition cursor-not-allowed"
                />
              </div>

              {/* State */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">
                  State
                </label>

                <input
                  type="text"
                  placeholder="Search State..."
                  value={stateName}
                  onChange={(e) => handleStateSearch(e.target.value)}
                  className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2.5 
    text-sm outline-none focus:border-emerald-500 focus:ring-2 
    focus:ring-emerald-500/40 transition"
                />

                {/* Dropdown */}
                {stateName.length > 0 && (
                  <div className="mt-2 max-h-40 overflow-y-auto bg-slate-900 border border-slate-700 rounded-xl">
                    {filteredStates.map((stateItem) => (
                      <div
                        key={stateItem}
                        onClick={() => handleCityLoad(stateItem)}
                        className="px-4 py-2 text-sm hover:bg-slate-800 cursor-pointer"
                      >
                        {stateItem}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">
                  City
                </label>

                <input
                  type="text"
                  placeholder={
                    stateName ? "Select City..." : "Select a state first"
                  }
                  value={cityName}
                  onChange={(e) => setCityName(e.target.value)}
                  disabled={!stateName}
                  className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2.5 
    text-sm outline-none focus:border-emerald-500 focus:ring-2 
    focus:ring-emerald-500/40 transition disabled:opacity-50"
                />

                {filteredCities.length > 0 && (
                  <div className="mt-2 max-h-40 overflow-y-auto bg-slate-900 border border-slate-700 rounded-xl">
                    {filteredCities
                      .filter((city) =>
                        city.toLowerCase().includes(cityName.toLowerCase()),
                      )
                      .map((cityItem) => (
                        <div
                          key={cityItem}
                          onClick={() => setCityName(cityItem)}
                          className="px-4 py-2 text-sm hover:bg-slate-800 cursor-pointer"
                        >
                          {cityItem}
                        </div>
                      ))}
                  </div>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2.5 pr-12 text-sm 
        outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-200"
                  >
                    {showPassword ? (
                      <EyeOffIcon size={20} />
                    ) : (
                      <EyeIcon size={20} />
                    )}
                  </button>
                </div>
              </div>
              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2.5 pr-12 text-sm 
        outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-200"
                  >
                    {showConfirmPassword ? (
                      <EyeOffIcon size={20} />
                    ) : (
                      <EyeIcon size={20} />
                    )}
                  </button>
                </div>
              </div>
              {/* Profession */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">
                  Select Your Profession
                </label>

                <select
                  value={profession}
                  onChange={(e) => handleProfessionSelect(e.target.value)}
                  className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2.5 text-sm 
  text-slate-300 outline-none focus:border-emerald-500 focus:ring-2 
  focus:ring-emerald-500/40 transition cursor-pointer"
                >
                  <option value="" disabled className="bg-slate-900">
                    Choose an option
                  </option>
                  <option
                    value="Investor"
                    className="bg-slate-900 text-slate-300"
                  >
                    Investor
                  </option>
                  <option
                    value="Entrepreneur"
                    className="bg-slate-900 text-slate-300"
                  >
                    Entrepreneur
                  </option>
                  <option
                    value="Banker"
                    className="bg-slate-900 text-slate-300"
                  >
                    Banker
                  </option>
                  <option
                    value="Business Advisor"
                    className="bg-slate-900 text-slate-300"
                  >
                    Business Advisor
                  </option>
                </select>
              </div>
            </form>
          </div>

          {/* RIGHT SECTION */}
          <div
            className="hidden lg:flex flex-col bg-linear-to-br from-emerald-500/20 via-slate-900 to-slate-950 
                p-8 w-full h-full overflow-y-auto"
          >
            <div className="flex-1 space-y-6">
              {!profession && (
                <div className="relative flex flex-col justify-center items-center w-full h-full py-16">
                  {/* 🔹 Floating Ambient Particles */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden -z-50">
                    <span className="particle w-6 h-6 bg-emerald-400/60"></span>
                    <span className="particle w-5 h-5 bg-cyan-400/50"></span>
                    <span className="particle w-4 h-4 bg-indigo-400/40"></span>
                    <span className="particle w-7 h-7 bg-emerald-300/70"></span>
                    <span className="particle w-3 h-3 bg-teal-400/60"></span>
                    <span className="particle w-8 h-8 bg-emerald-500/50"></span>
                  </div>
                  {/* 🔹 Main Card */}
                  <div
                    className="relative w-full max-w-lg mx-auto p-10 rounded-3xl border border-slate-800 
      bg-linear-to-b from-slate-900/70 to-slate-900/40 shadow-xl backdrop-blur-md animate-fadeIn"
                  >
                    {/* Glow background ring */}
                    <div className="absolute inset-0 bg-emerald-400/10 blur-3xl rounded-3xl -z-10"></div>

                    {/* Heading */}
                    <h3 className="text-3xl font-semibold text-slate-100 text-center">
                      Welcome to InvestConnect
                    </h3>

                    {/* Subheading */}
                    <p className="mt-2 text-base text-slate-400 text-center">
                      Select a profession to personalize your onboarding
                      experience.
                    </p>

                    {/* Illustration with ring glow */}
                    <div className="flex justify-center mt-8 relative">
                      {/* Outer Gradient Ring */}
                      <div className="absolute inset-0 flex items-center justify-center animate-ringGlow">
                        <div className="h-36 w-36 rounded-full bg-linear-to-tr from-emerald-400 to-cyan-500 blur-xl opacity-40"></div>
                      </div>

                      {/* Image container */}
                      <div className="bg-slate-800/50 p-5 rounded-2xl border border-slate-700 shadow-inner z-10 animate-ringGlow">
                        <img
                          src="/icons/profession-placeholder.jpg"
                          alt="Onboarding Illustration"
                          className="h-28 w-28 object-contain"
                        />
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-500 text-center mt-6">
                      Investors, Entrepreneurs, Bankers & Advisors will see
                      custom fields here.
                    </p>
                  </div>
                </div>
              )}

              {profession === "Investor" && (
                <InvestorFields
                  investorType={investorType}
                  setInvestorType={setInvestorType}
                  budgetRange={budgetRange}
                  setBudgetRange={setBudgetRange}
                  industries={industries}
                  setIndustries={setIndustries}
                  experienceYears={experienceYears}
                  setExperienceYears={setExperienceYears}
                  experienceStartups={experienceStartups}
                  setExperienceStartups={setExperienceStartups}
                  linkedin={linkedin}
                  setLinkedin={setLinkedin}
                  documents={documents}
                  setDocuments={setDocuments}
                />
              )}

              {profession === "Entrepreneur" && (
                <EntrepreneurFields
                  startupName={startupName}
                  setStartupName={setStartupName}
                  industry={industry}
                  setIndustry={setIndustry}
                  stage={stage}
                  setStage={setStage}
                  pitchSummary={pitchSummary}
                  setPitchSummary={setPitchSummary}
                  problem={problem}
                  setProblem={setProblem}
                  targetMarket={targetMarket}
                  setTargetMarket={setTargetMarket}
                  investmentAmount={investmentAmount}
                  setInvestmentAmount={setInvestmentAmount}
                  equityOffered={equityOffered}
                  setEquityOffered={setEquityOffered}
                  revenue={revenue}
                  setRevenue={setRevenue}
                  pitchDeck={pitchDeck}
                  setPitchDeck={setPitchDeck}
                />
              )}

              {profession === "Banker" && (
                <BankerFields
                  bankName={bankName}
                  setBankName={setBankName}
                  branchLocation={branchLocation}
                  setBranchLocation={setBranchLocation}
                  designation={designation}
                  setDesignation={setDesignation}
                  experienceYears={experienceYears}
                  setExperienceYears={setExperienceYears}
                  loanServices={loanServices}
                  setLoanServices={setLoanServices}
                  minTurnover={minTurnover}
                  setMinTurnover={setMinTurnover}
                  requiredDocs={requiredDocs}
                  setRequiredDocs={setRequiredDocs}
                />
              )}

              {profession === "Business Advisor" && (
                <AdvisorFields
                  advisorType={advisorType}
                  setAdvisorType={setAdvisorType}
                  firmName={firmName}
                  setFirmName={setFirmName}
                  experienceYears={experienceYears}
                  setExperienceYears={setExperienceYears}
                  expertise={expertise}
                  setExpertise={setExpertise}
                  services={services}
                  setServices={setServices}
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  linkedin={linkedin}
                  setLinkedin={setLinkedin}
                />
              )}
            </div>

            {/* STICKY BOTTOM SECTION */}
            <div className="mt-10 pt-6 border-t border-slate-800 space-y-5">
              {/* Terms */}
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-600 bg-slate-900 
      text-emerald-500 focus:ring-emerald-500"
                />
                <span>
                  I agree to the{" "}
                  <a
                    className="text-emerald-400 hover:text-emerald-300"
                    href="#"
                  >
                    Terms & Conditions
                  </a>
                </span>
              </div>

              {/* Messages */}
              <div className="space-y-1">
                {errorMsg && <p className="text-red-500 text-sm">{errorMsg}</p>}
                {successMsg && (
                  <p className="text-green-400 text-sm">{successMsg}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                form="signupForm"
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 px-4 py-3 text-sm font-medium text-slate-950 shadow-lg shadow-emerald-500/30 transition"
              >
                {loading ? "Creating account..." : "Create account"}
              </button>

              {/* Redirect */}
              <p className="text-xs text-slate-500 pt-2 text-center">
                Already have an account?{" "}
                <a
                  href="/login"
                  className="text-emerald-400 hover:text-emerald-300 font-medium"
                >
                  Sign in
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
