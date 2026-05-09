import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "AI Lease Risk Predictor",
  description:
    "Predict the default risk of leasing customers using a rule-based engine combined with AI explanations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen gradient-bg">
        <Navbar />
        <main className="container py-8 animate-fade-in">{children}</main>
        <footer className="container border-t py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} AI Lease Risk Predictor — Built with
          Next.js, .NET 7 & OpenAI.
        </footer>
      </body>
    </html>
  );
}
