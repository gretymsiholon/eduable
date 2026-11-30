
import type { Metadata } from "next";
import { AccessibilityProvider } from "./accessibility/accessibility-provider";
import { AuthProvider } from "@/components/auth/auth-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduAble - Learning for Everyone",
  description:
    "An inclusive learning platform designed to adapt to every learner.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AccessibilityProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
