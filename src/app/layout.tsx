import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sachin Patel | Senior DevOps & Infrastructure Engineer Portfolio",
  description: "Enterprise DevOps & SRE leader with 14+ years experience. Specializing in AWS/Azure landing zones, AKS/EKS orchestration, secure CI/CD pipelines, SRE observability, and FinOps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-canvas text-slate-100 font-sans">
        {children}
      </body>
    </html>
  );
}
