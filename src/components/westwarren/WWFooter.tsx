import Image from "next/image";
import { APP_LINKS } from "@/lib/data";
import { MAIN_SITE, WW_INFO, WW_SERVICE_TIMES } from "@/lib/westwarren";

export default function WWFooter() {
  return (
    <footer className="texture bg-ink-texture">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Palace Church logo"
              width={44}
              height={44}
              className="rounded-full"
            />
            <span className="leading-none">
              <span className="block text-lg font-bold uppercase">Palace Church</span>
              <span className="block font-serif text-accent">West Warren</span>
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/70">
            A place to worship, pray and belong in West Warren, MA.
          </p>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">Visit</h3>
          <a
            href={WW_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block text-white/85 transition hover:text-accent"
          >
            {WW_INFO.street}
            <br />
            {WW_INFO.cityLine}
          </a>
          {WW_SERVICE_TIMES.map((s) => (
            <p key={s.day} className="mt-3 text-white/85">
              {s.day}s · {s.time}
            </p>
          ))}
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">Contact</h3>
          <a href={WW_INFO.phoneHref} className="mt-4 block text-white/85 transition hover:text-accent">
            {WW_INFO.phone}
          </a>
          <a href={`mailto:${WW_INFO.email}`} className="mt-2 block break-all text-white/85 transition hover:text-accent">
            {WW_INFO.email}
          </a>
          <p className="mt-2 text-white/85">{WW_INFO.pastor}</p>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">Palace Church</h3>
          <a href={`${MAIN_SITE}/give`} className="mt-4 block text-white/85 transition hover:text-accent">Give</a>
          <a href={`${MAIN_SITE}/resources`} className="mt-2 block text-white/85 transition hover:text-accent">Courses</a>
          <a href={APP_LINKS.appStore} target="_blank" rel="noopener noreferrer" className="mt-2 block text-white/85 transition hover:text-accent">App Store</a>
          <a href={APP_LINKS.googlePlay} target="_blank" rel="noopener noreferrer" className="mt-2 block text-white/85 transition hover:text-accent">Google Play</a>
          <a href={MAIN_SITE} className="mt-2 block text-white/85 transition hover:text-accent">Palace Church Stoughton</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-white/50 sm:px-8">
          © {new Date().getFullYear()} Palace Church. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
