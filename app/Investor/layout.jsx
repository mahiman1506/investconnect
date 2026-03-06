"use client";

import React from "react";
import { AuthProvider } from "@/context/AuthContext";
import InvestorLayout from "./components/InvestorLayout";

export default function Layout({ children }) {
  return (
    <InvestorLayout>
      <AuthProvider>{children}</AuthProvider>
    </InvestorLayout>
  );
}
