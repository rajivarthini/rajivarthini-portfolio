import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://rajivarthini-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rajivarthini R J | AI & Data Science Student | Software Developer",
  description:
    "Explore the portfolio of Rajivarthini R J, an Artificial Intelligence and Data Science student at Coimbatore Institute of Technology, showcasing projects in AI, machine learning, full-stack development and software engineering.",
  keywords: [
    "Rajivarthini R J",
    "Artificial Intelligence",
    "Data Science",
    "Software Developer",
    "Machine Learning",
    "Full-Stack Developer",
  ],
  authors: [{ name: "Rajivarthini R J", url: siteUrl }],
  creator: "Rajivarthini R J",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Rajivarthini R J Portfolio",
    title: "Rajivarthini R J | AI & Data Science Student | Software Developer",
    description:
      "AI, machine learning, full-stack development and software engineering projects by Rajivarthini R J.",
    images: [
      {
        url: "/images/profile.webp",
        width: 1200,
        height: 1200,
        alt: "Rajivarthini R J",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajivarthini R J | AI & Data Science Student | Software Developer",
    description:
      "Explore AI, machine learning, full-stack development and software engineering projects.",
    images: ["/images/profile.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10091f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
