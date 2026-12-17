"use client";

import Image from "next/image";
import { useState } from "react";
import { WW_INFO, WW_NAV } from "@/lib/westwarren";

const navLinkClass =
  "text-[13px] font-semibold uppercase tracking-[0.08em] text-foreground transition hover:text-primary";

export default function WWHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-5 py-3 sm:px-8">
        <a href="#top" className="flex flex-shrink-0 items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Palace Church logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="leading-none">
            <span className="block text-[19px] font-bold uppercase tracking-tight">
              Palace Church
            </span>
            <span className="block font-serif text-[15px] text-primary">
              West Warren
            </span>
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          {WW_NAV.map((link) => (
            <a key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </a>
          ))}
          <a href={WW_INFO.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid !px-5 !py-2.5">
            Get Directions
          </a>
        </nav>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="ml-auto flex h-10 w-10 flex-col items-end justify-center gap-[6px] text-foreground transition hover:text-primary lg:hidden"
        >
          <span className={`block h-[2px] w-7 bg-current transition ${open ? "translate-y-[8px] rotate-45" : ""}`} />
          <span className={`block h-[2px] w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
          <span className={`block h-[2px] w-7 bg-current transition ${open ? "-translate-y-[8px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="border-t border-surface-border bg-white px-5 pb-6 pt-2 lg:hidden">
          {WW_NAV.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-surface-border py-4 text-lg font-semibold"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WW_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid mt-6 w-full"
          >
            Get Directions
          </a>
        </nav>
      )}
    </header>
  );
}
