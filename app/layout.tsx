import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sagar Kumar Prajapati | CSE Student & Data Science Enthusiast",
  description:
    "Portfolio of Sagar Kumar Prajapati — CSE student at LPU specializing in Data Science, DSA, and Software Development. Creator of CPU Scheduler Simulator, Feel the Vibe AI, and Loan Defaulter EDA.",
  keywords: [
    "Sagar Kumar Prajapati",
    "CSE portfolio",
    "Data Science",
    "Python developer",
    "LPU",
    "Machine Learning",
    "DSA",
  ],
  authors: [{ name: "Sagar Kumar Prajapati" }],
  openGraph: {
    title: "Sagar Kumar Prajapati | CSE Student & Data Science Enthusiast",
    description: "3D interactive portfolio showcasing projects, skills, and achievements.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
