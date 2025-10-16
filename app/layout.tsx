import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Image Processing Dashboard",
  description: "Upload images and track AI processing jobs." 
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
