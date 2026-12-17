import Image from "next/image";
import { APP_LINKS } from "@/lib/data";
import {
  MAIN_SITE,
  WW_EXPECT,
  WW_INFO,
  WW_SERVICE_TIMES,
} from "@/lib/westwarren";

// Placeholder photos are shared with the Stoughton site
// (/public/images/placeholders). Swap in real West Warren photos when ready.

export default function WestWarrenHome() {
  const service = WW_SERVICE_TIMES[0];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src="/images/placeholders/hero.jpg"
          alt="Worship at Palace Church"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />
        <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 lg:pb-36 lg:pt-40">
          <span className="ribbon ribbon-light">West Warren, MA</span>
          <h1 className="mt-8 max-w-4xl text-5xl font-bold sm:text-7xl lg:text-8xl">
            Friday Nights at Palace Church
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            Worship, prayer and a word from God every {service.day} at{" "}
            {service.time}. Come as you are. There&apos;s a seat saved for you.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#visit" className="btn btn-gold">
              Plan Your Visit
            </a>
            <a
              href={WW_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Service bar */}
      <section className="bg-evergreen">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:text-left">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/70">
            Join us this week
          </p>
          <p className="text-lg font-semibold">
            {service.day}s · {service.time} · {WW_INFO.street}, West Warren
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
          <div>
            <span className="ribbon">Who We Are</span>
            <h2 className="mt-7 text-5xl font-bold sm:text-6xl">
              A Church for West Warren
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-text-secondary">
              Palace Church West Warren is part of the Palace Church family,
              bringing the same heart for worship, prayer and real community to
              the Quaboag Valley. We believe God is still moving in small towns,
              and we&apos;d love for you to be part of what He&apos;s doing here.
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-secondary">
              Whether you&apos;ve followed Jesus for years or you&apos;re just
              starting to ask questions, you&apos;ll find people ready to
              welcome you, pray with you and walk with you.
            </p>
          </div>
          <div className="polaroid tilt-right mx-auto w-full max-w-xl">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/placeholders/our-story.jpg"
                alt="Palace Church gathering"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="scroll-mt-20 bg-surface">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
          <div>
            <span className="ribbon">Plan a Visit</span>
            <h2 className="mt-7 text-5xl font-bold sm:text-6xl">
              When &amp; Where
            </h2>
            <dl className="mt-10 space-y-6">
              {WW_SERVICE_TIMES.map((s) => (
                <div key={s.day} className="border-l-4 border-primary pl-5">
                  <dt className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
                    {s.type}
                  </dt>
                  <dd className="mt-1 text-3xl font-bold">
                    {s.day}s · {s.time}
                  </dd>
                </div>
              ))}
              <div className="border-l-4 border-primary pl-5">
                <dt className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
                  Address
                </dt>
                <dd className="mt-1 text-2xl font-bold">
                  {WW_INFO.street}
                  <span className="block text-lg font-normal text-text-secondary">
                    {WW_INFO.cityLine}
                  </span>
                </dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={WW_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
              >
                Get Directions
              </a>
              <a href={WW_INFO.phoneHref} className="btn btn-dark">
                Call {WW_INFO.phone}
              </a>
            </div>
          </div>
          <div className="min-h-[360px] overflow-hidden border border-surface-border bg-white shadow-sm">
            <iframe
              title="Map to Palace Church West Warren"
              src={WW_INFO.mapsEmbed}
              className="h-full min-h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <span className="ribbon">First Time?</span>
          <h2 className="mt-7 max-w-3xl text-5xl font-bold sm:text-6xl">
            What to Expect on a Friday Night
          </h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WW_EXPECT.map((item, i) => (
              <div
                key={item.title}
                className="border border-surface-border bg-white p-7"
              >
                <span className="font-mono text-sm text-primary">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-2xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-text-secondary">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pastor */}
      <section id="pastor" className="texture bg-evergreen scroll-mt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[2fr_3fr] lg:py-32">
          <div className="polaroid tilt-left mx-auto w-full max-w-sm">
            {/* TODO: replace with a real photo of Pastor Akin, e.g.
                <Image src="/images/pastor-akin.jpg" alt="Pastor Akin Adeboye" fill className="object-cover" /> */}
            <div className="relative flex aspect-[4/5] flex-col items-center justify-center bg-surface text-ink">
              <span className="flex h-28 w-28 items-center justify-center rounded-full bg-primary font-serif text-4xl text-white">
                AA
              </span>
              <span className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted">
                Photo coming soon
              </span>
            </div>
          </div>
          <div>
            <span className="ribbon ribbon-light">Our Pastor</span>
            <h2 className="mt-7 text-5xl font-bold sm:text-6xl">
              {WW_INFO.pastor}
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85">
              {WW_INFO.pastorShort} leads Palace Church with a passion for
              prayer, worship and seeing people find freedom and purpose in
              Christ. He&apos;s excited to build a church family in West Warren
              and would love to meet you on a Friday night.
            </p>
            <a href="#contact" className="btn btn-gold mt-10">
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* Next steps */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <span className="ribbon">Next Steps</span>
          <h2 className="mt-7 text-5xl font-bold sm:text-6xl">
            Take Your Next Step
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <a
              href={`${MAIN_SITE}/salvation`}
              className="group border border-surface-border bg-white p-8 transition hover:border-primary"
            >
              <h3 className="text-2xl font-bold group-hover:text-primary">
                I Gave My Life to Jesus
              </h3>
              <p className="mt-3 leading-relaxed text-text-secondary">
                Let us know so we can celebrate with you and help you take
                your first steps.
              </p>
            </a>
            <a
              href={`mailto:${WW_INFO.email}?subject=Prayer%20Request%20(West%20Warren)`}
              className="group border border-surface-border bg-white p-8 transition hover:border-primary"
            >
              <h3 className="text-2xl font-bold group-hover:text-primary">
                Ask for Prayer
              </h3>
              <p className="mt-3 leading-relaxed text-text-secondary">
                Send us your request. Our team would be honored to pray with
                you.
              </p>
            </a>
            <a
              href={`${MAIN_SITE}/give`}
              className="group border border-surface-border bg-white p-8 transition hover:border-primary"
            >
              <h3 className="text-2xl font-bold group-hover:text-primary">
                Give
              </h3>
              <p className="mt-3 leading-relaxed text-text-secondary">
                Partner with what God is doing through Palace Church.
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* App + contact */}
      <section id="contact" className="scroll-mt-20 bg-surface">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
          <div>
            <span className="ribbon">Contact</span>
            <h2 className="mt-7 text-5xl font-bold sm:text-6xl">
              We&apos;d Love to Hear From You
            </h2>
            <ul className="mt-10 space-y-5 text-lg">
              <li>
                <span className="block font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
                  Phone
                </span>
                <a href={WW_INFO.phoneHref} className="font-semibold hover:text-primary">
                  {WW_INFO.phone}
                </a>
              </li>
              <li>
                <span className="block font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
                  Email
                </span>
                <a href={`mailto:${WW_INFO.email}`} className="break-all font-semibold hover:text-primary">
                  {WW_INFO.email}
                </a>
              </li>
              <li>
                <span className="block font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
                  Address
                </span>
                <span className="font-semibold">{WW_INFO.address}</span>
              </li>
              <li>
                <span className="block font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
                  Pastor
                </span>
                <span className="font-semibold">{WW_INFO.pastor}</span>
              </li>
            </ul>
          </div>
          <div className="flex flex-col justify-center border border-surface-border bg-white p-10">
            <Image
              src="/images/app-icon.png"
              alt="Palace Church app icon"
              width={72}
              height={72}
              className="rounded-2xl"
            />
            <h3 className="mt-6 text-3xl font-bold">Get the Palace Church App</h3>
            <p className="mt-3 leading-relaxed text-text-secondary">
              Sermons, prayer, courses and church updates, all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={APP_LINKS.appStore} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                App Store
              </a>
              <a href={APP_LINKS.googlePlay} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                Google Play
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
