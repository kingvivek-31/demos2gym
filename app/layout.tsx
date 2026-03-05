import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Just Fitt Gym | Dwarka, Delhi — Premium Fitness Center",
  description: "Just Fitt Gym in Sector 11, Dwarka, Delhi. State-of-the-art equipment, expert trainers, and a powerful community. Join today for strength training, cardio, personal training & more.",
  keywords: "gym Dwarka Delhi, fitness center Dwarka, personal trainer Delhi, strength training, bodybuilding gym, Just Fitt Gym",
  openGraph: {
    title: "Just Fitt Gym | Dwarka, Delhi",
    description: "Transform your body at Delhi's premier fitness center.",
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
