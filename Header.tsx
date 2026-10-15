"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import MobileMenu from "@/components/MobileMenu";
import { MINISTRIES } from "@/lib/data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/sermons", label: "Sermons" },
  { href: "/resources", label: "Courses" },
  { href: "/give", label: "Give" },
];

const navLinkClass =
  "text-[13px] font-semibold uppercase tracking-[0.08em] text-foreground transition hover:text-primary";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-5 py-3 sm:px-8">
        <Link href="/" className="flex flex-shrink-0 items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Palace Church logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="leading-none">
            <span className="block text-[19px] font-bold uppercase tracking-tight">
              Palace
            </span>
            <span className="block font-serif text-[15px] text-text-secondary">
              Church
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          {NAV_LINKS.slice(0, 3).map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}

          {/* Ministries dropdown */}
          <div className="group relative">
            <button
              className={`${navLinkClass} flex items-center gap-1`}
              aria-haspopup="true"
            >
              Ministries
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-3.5 w-3.5 transition group-hover:rotate-180"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="border border-surface-border bg-white p-2 shadow-xl">
                {MINISTRIES.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/ministries/${m.slug}`}
                    className="block px-4 py-2.5 text-sm text-text-secondary transition hover:bg-background hover:text-primary"
                  >
                    {m.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {NAV_LINKS.slice(3).map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-4">
          <Link
            href="/login"
            aria-label="Log In"
            title="Log In"
            className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition hover:text-primary"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M20 21a8 8 0 0 0-16 0" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>
          <button
            aria-label="Menu"
            onClick={() => setMenuOpen(true)}
            className="flex h-10 w-10 flex-col items-end justify-center gap-[6px] text-foreground transition hover:text-primary"
          >
            <span className="block h-[2px] w-7 bg-current" />
            <span className="block h-[2px] w-5 bg-current" />
            <span className="block h-[2px] w-7 bg-current" />
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
