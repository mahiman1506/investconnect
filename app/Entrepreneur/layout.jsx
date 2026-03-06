"use client";

import React from "react";
import { AuthProvider } from "@/context/AuthContext";
import EntrepreneurLayout from "./components/EntrepreneurLayout";

export default function Layout({ children }) {
  return (
    <EntrepreneurLayout>
      <AuthProvider>{children}</AuthProvider>
    </EntrepreneurLayout>
  );
}
