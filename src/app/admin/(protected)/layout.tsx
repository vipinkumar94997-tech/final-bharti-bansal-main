import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import AdminLayout from "@/screens/admin/AdminLayout";
import { getSession } from "@/lib/auth";

export default async function Layout({ children }: { children: ReactNode }) {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin/login");
  return <AdminLayout>{children}</AdminLayout>;
}
