"use client";

import React from "react";

import AdvisorLayout from "./components/BusinessAdvisorLayout";
import { AuthProvider } from "../../context/AuthContext";

export default function Layout({ children }) {
  return (
    <AdvisorLayout>
      <AuthProvider>{children}</AuthProvider>
    </AdvisorLayout>
  );
}
