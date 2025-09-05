import AppAuthLayout from "@/layout/authLayout";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppAuthLayout>{children}</AppAuthLayout>;
}
