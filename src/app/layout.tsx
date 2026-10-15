import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Palace Church | Stoughton, MA",
  description:
    "Palace Church is a community in Stoughton, MA passionate about worship, prayer, and connection. Join us Sundays at 10:00 AM.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Chivo+Mono:wght@400;500&family=Host+Grotesk:wght@400;500;600;700&family=Merriweather:ital,wght@0,400;0,700;1,400&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
