import type { Metadata } from "next";
import { Kanit, JetBrains_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { GrainOverlay } from "@/components/GrainOverlay";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const faviconSvg =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none'%3E%3Crect width='24' height='24' rx='6' fill='%230C0C0C'/%3E%3Cpath d='M13.5 5.5v9a3.5 3.5 0 0 1-3.5 3.5H8' stroke='%23D7E2EA' stroke-width='2' stroke-linecap='round'/%3E%3Ccircle cx='16.2' cy='7.2' r='1.8' fill='%23B600A8'/%3E%3C/svg%3E";

export const metadata: Metadata = {
  title: "Jay Trivedi — Solution Consultant, Workforce Management & SaaS",
  description:
    "Solution Consultant specializing in Workforce Management (WFM) and Enterprise SaaS at UKG. Computer Science foundation across AI safety, machine learning, data analytics, and cybersecurity.",
  keywords: [
    "Jay Trivedi",
    "Solution Consultant",
    "Workforce Management",
    "WFM",
    "UKG",
    "Enterprise SaaS",
    "LLM Safety",
    "Machine Learning",
    "Cybersecurity",
    "Portfolio",
  ],
  authors: [{ name: "Jay Trivedi" }],
  creator: "Jay Trivedi",
  publisher: "Jay Trivedi",
  robots: "index, follow",
  icons: {
    icon: faviconSvg,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jayu1214.github.io/portfolio/",
    title: "Jay Trivedi — Solution Consultant, Workforce Management & SaaS",
    description:
      "Aligning enterprise Workforce Management & SaaS capabilities with measurable business outcomes. UKG · AI Safety · Systems Engineering.",
    siteName: "Jay Trivedi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay Trivedi — Solution Consultant, Workforce Management & SaaS",
    description:
      "Aligning enterprise Workforce Management & SaaS capabilities with measurable business outcomes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${kanit.variable} ${jetbrainsMono.variable}`}
      style={{ background: "#0C0C0C", color: "#D7E2EA" }}
    >
      <body
        className="font-sans antialiased bg-[#0C0C0C] text-[#D7E2EA] overflow-x-clip min-h-screen selection:bg-[#B600A8]/35 selection:text-white"
        style={{ background: "#0C0C0C", color: "#D7E2EA" }}
      >
        <GrainOverlay />
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3200,
            style: {
              background: "#121212",
              color: "#D7E2EA",
              border: "1px solid rgba(215, 226, 234, 0.25)",
              borderRadius: "10px",
              fontSize: "13px",
              fontFamily: "var(--font-kanit), sans-serif",
            },
          }}
        />
      </body>
    </html>
  );
}
