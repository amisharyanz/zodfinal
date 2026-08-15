import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Server Tools Lifecycle & Zod Schema Showcase",
  description:
    "Production-grade AI chatbot tool lifecycle demonstration with typed Zod schemas, 4-stage tool part transitions (input-streaming, input-available, output-available, output-error), and interactive component rendering.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
