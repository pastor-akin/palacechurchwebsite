import Image from "next/image";
import Link from "next/link";
import { APP_LINKS, CHURCH_INFO, SERVICE_TIMES } from "@/lib/data";

const PRIMARY_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/sermons", label: "Sermons" },
  { href: "/give", label: "Give" },
  { href: "/resources", label: "Courses" },
  { href: "/study-guides", label: "Study Guides" },
];

const SECONDARY_LINKS = [
  { href: "/beliefs", label: "Beliefs" },
  { href: "/salvation", label: "Just Saved?" },
  { href: "/baptism", label: "Baptism" },
  { href: "/prayer", label: "Need Prayer" },
  { href: "/ministries/deliverance", label: "Deliverance" },
];

const instagramUrl = `https://instagram.com/${CHURCH_INFO.instagram.replace("@", "")}`;

export default function Footer() {
  return (
    <footer id="visit" className="texture bg-ink-texture">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.1fr_0.8fr_0.8fr_1.5fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Palace Church logo"
              width={44}
              height={44}
              className="rounded-full"
            />
            <span className="leading-none">
              <span className="block text-xl font-bold uppercase tracking-tight">
                Palace
              </span>
              <span className="block font-serif text-base text-white/70">
                Church
              </span>
            </span>
          </Link>
          <p className="mt-6 text-sm leading-relaxed text-white/70">
            {CHURCH_INFO.address}
          </p>
          <p className="mt-2 text-sm text-white/70">{CHURCH_INFO.phone}</p>
          <a
            href={`mailto:${CHURCH_INFO.email}`}
            className="mt-1 block text-sm text-white/70 transition hover:text-white"
          >
            {CHURCH_INFO.email}
          </a>
        </div>

        <ul className="space-y-3">
          {PRIMARY_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-[13px] font-semibold uppercase tracking-[0.08em] transition hover:text-accent"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="space-y-3">
          {SECONDARY_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-[13px] font-semibold uppercase tracking-[0.08em] transition hover:text-accent"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div>
          <p className="font-serif text-xl leading-snug sm:text-2xl">
            Worship with us this week.
          </p>
          <ul className="mt-5 space-y-2">
            {SERVICE_TIMES.map((s) => (
              <li
                key={s.day}
                className="flex items-baseline justify-between gap-4 border-b border-white/15 pb-2 font-mono text-sm"
              >
                <span className="uppercase tracking-wider text-white/70">
                  {s.type}
                </span>
                <span>
                  {s.day} · {s.time}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={APP_LINKS.appStore} className="btn btn-light !px-5 !py-2.5">
              App Store
            </a>
            <a href={APP_LINKS.googlePlay} className="btn btn-light !px-5 !py-2.5">
              Google Play
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-5 py-6 text-xs text-white/60 sm:flex-row sm:px-8">
        <p>
          &copy; {new Date().getFullYear()} {CHURCH_INFO.name} · {CHURCH_INFO.location}. All
          rights reserved.
        </p>
        <a
          href={instagramUrl}
          aria-label="Instagram"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-white hover:bg-white hover:text-ink"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
