"use client";

import React from "react";
import BankerLayout from "./components/BankerLayout";
import { AuthProvider } from "@/context/AuthContext";

export default function Layout({ children }) {
  return (
    <BankerLayout>
      <AuthProvider>{children}</AuthProvider>
    </BankerLayout>
  );
}
