import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { GrainOverlay } from "@/components/GrainOverlay";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const faviconSvg =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none'%3E%3Crect width='24' height='24' rx='6' fill='%23000'/%3E%3Cpath d='M13.5 5.5v9a3.5 3.5 0 0 1-3.5 3.5H8' stroke='%23fff' stroke-width='2' stroke-linecap='round'/%3E%3Ccircle cx='16.2' cy='7.2' r='1.6' fill='%23fff'/%3E%3C/svg%3E";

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
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      style={{ background: "#000000", color: "#ffffff" }}
    >
      <body
        className="font-sans antialiased bg-black text-white overflow-x-clip min-h-screen selection:bg-white/20 selection:text-white"
        style={{ background: "#000000", color: "#ffffff" }}
      >
        <GrainOverlay />
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3200,
            style: {
              background: "#0d0d0d",
              color: "#f4f4f4",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              borderRadius: "10px",
              fontSize: "13px",
              fontFamily: "var(--font-inter), sans-serif",
            },
          }}
        />
      </body>
    </html>
  );
}
