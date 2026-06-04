import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IoT Security Audit — FCC Compliance Checker",
  description: "Scan IoT devices and firmware for security vulnerabilities and compliance with proposed FCC regulations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8f02d6bf-d0bb-4540-92b5-3ec4dba06c0b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
