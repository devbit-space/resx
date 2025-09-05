import type { Metadata } from "next";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Inter } from "next/font/google";

import "./globals.css";
import { ToastContainer } from "react-toastify";
import ProgressProviders from "../components/providers/page";
import { ContextProvider } from "@/context/main";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GSL",
  description: "RESX STUDIO",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastContainer theme="colored" />
        <ProgressProviders />
        <ContextProvider>
          <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>{children}</GoogleOAuthProvider>
        </ContextProvider>
      </body>
    </html>
  );
}
