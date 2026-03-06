"use client";

import { AuthProvider } from "@/context/AuthContext";
import AdminLayout from "./components/AdminLayout";

export default function Layout({ children }) {
  return (
    <AdminLayout>
      <AuthProvider>{children}</AuthProvider>
    </AdminLayout>
  );
}
