import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iron & Elite — Elite Performance Gym",
  description:
    "High-octane training for those who demand more. No excuses. No compromises. Just results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col" style={{ backgroundColor: "#131313" }}>
        {children}
      </body>
    </html>
  );
}
