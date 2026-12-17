import type { Metadata } from "next";
import WWHeader from "@/components/westwarren/WWHeader";
import WWFooter from "@/components/westwarren/WWFooter";
import "./westwarren.css";

// West Warren has its own header, footer, colors and tab title, so it
// reads as its own website rather than a page of the Stoughton site.
export const metadata: Metadata = {
  title: "Palace Church West Warren | West Warren, MA",
  description:
    "Palace Church West Warren meets Fridays at 6:30 PM at 74 North Street, West Warren, MA. Pastor Akin Adeboye. Everyone is welcome.",
};

export default function WestWarrenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="ww-theme flex min-h-full flex-1 flex-col">
      <WWHeader />
      <main id="top" className="flex-1">
        {children}
      </main>
      <WWFooter />
    </div>
  );
}
