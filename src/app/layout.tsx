import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Robo-Buddy | Kids Coding App",
  description: "A fun way for kids to learn coding with an AI buddy!",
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
