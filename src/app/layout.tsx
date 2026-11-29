import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Orbitron } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jay Trivedi | Solution Consultant — Workforce Management & SaaS",
  description:
    "Solution Consultant specializing in Workforce Management (WFM) and Enterprise SaaS at UKG. B.Tech Computer Science graduate with hands-on experience in AI safety, machine learning, data analytics, and cybersecurity.",
  keywords: [
    "Jay Trivedi",
    "Solution Consultant",
    "Workforce Management",
    "WFM",
    "UKG",
    "SaaS",
    "Machine Learning",
    "Cybersecurity",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: "Jay Trivedi" }],
  creator: "Jay Trivedi",
  publisher: "Jay Trivedi",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jayu1214.github.io/portfolio/",
    title: "Jay Trivedi | Solution Consultant — Workforce Management & SaaS",
    description:
      "Solution Consultant specializing in Workforce Management (WFM) at UKG with a Computer Science foundation in AI safety, ML, and cybersecurity.",
    siteName: "Jay Trivedi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay Trivedi | Solution Consultant — Workforce Management & SaaS",
    description:
      "Solution Consultant specializing in Workforce Management (WFM) at UKG with a Computer Science foundation in AI safety, ML, and cybersecurity.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${orbitron.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "hsl(var(--card))",
                color: "hsl(var(--card-foreground))",
                border: "1px solid hsl(var(--border))",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
