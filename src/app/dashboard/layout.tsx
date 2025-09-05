import DashboardLayout from "@/layout/dashboardLayout";

export default function dashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
