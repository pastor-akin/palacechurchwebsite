import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import {
  APP_LINKS,
  CHURCH_INFO,
  GROUPS,
  MINISTRIES,
  SERVICE_TIMES,
} from "@/lib/data";

// Placeholder photos live in /public/images/placeholders — each one is
// labeled with the real photo it should be replaced by.
const INVOLVED = [
  {
    title: "Join a Group",
    link: "Find a group",
    href: "#this-week",
    image: "/images/placeholders/card-group.jpg",
  },
  {
    title: "Serve on a Team",
    link: "Volunteer",
    href: `mailto:${CHURCH_INFO.email}?subject=I%27d%20like%20to%20serve`,
    image: "/images/placeholders/card-serve.jpg",
  },
  {
    title: "Pray With Us",
    link: "Prayer ministry",
    href: "/ministries/prayer",
    image: "/images/placeholders/card-pray.jpg",
  },
  {
    title: "Grow in a Course",
    link: "View courses",
    href: "/resources",
    image: "/images/placeholders/card-courses.jpg",
  },
];

const MARQUEE = [
  "Sunday Service · 10 AM",
  "Wednesday Bible Study · 7 PM",
  "Get the Palace Church App",
  "Everyone Is Welcome",
];

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

export default function Home() {
  const marqueeItems = [...MARQUEE, ...MARQUEE];

  return (
    <>
      <Header />

      <main className="flex-1">
        <HeroSection />

        {/* Our story — dark textured split */}
        <section id="about" className="texture bg-ink-texture">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
            <div>
              <span className="ribbon ribbon-light">Our Story</span>
              <h2 className="mt-7 text-5xl font-bold sm:text-6xl lg:text-7xl">
                A Family Built on Prayer
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80">
                Palace Church is a growing community in Stoughton where worship
                is wholehearted, prayer comes first, and nobody has to walk
                through life alone. Whether you&apos;ve followed Jesus for years
                or are just curious, you&apos;ll find people ready to know you.
              </p>
              <Link href="/about" className="btn btn-light mt-10">
                Find Out More
              </Link>
            </div>
            <div className="polaroid tilt-right mx-auto w-full max-w-xl">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/placeholders/our-story.jpg"
                  alt="Palace Church sanctuary"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* New here */}
        <section id="new-here" className="overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
            <div className="relative mx-auto h-[440px] w-full max-w-lg sm:h-[520px]">
              <div className="polaroid tilt-left absolute left-0 top-0 w-[68%]">
                <div className="relative aspect-[9/11]">
                  <Image
                    src="/images/placeholders/welcome-1.jpg"
                    alt="Greeters welcoming guests at Palace Church"
                    fill
                    sizes="(min-width: 1024px) 30vw, 65vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="polaroid tilt-right absolute bottom-0 right-0 w-[58%]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/placeholders/welcome-2.jpg"
                    alt="A Palace Church small group"
                    fill
                    sizes="(min-width: 1024px) 25vw, 55vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div>
              <span className="ribbon">First Time?</span>
              <h2 className="mt-7 text-5xl font-bold sm:text-6xl">
                New Here? We&apos;re Glad You Came.
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-text-secondary">
                Visiting a church for the first time can feel like a big step.
                Expect warm faces at the door, worship that lifts your eyes to
                God, a message rooted in Scripture, and a safe, fun space for
                your kids. Grab a coffee and stay a while.
              </p>
              <dl className="mt-8 grid max-w-md gap-4 sm:grid-cols-2">
                {SERVICE_TIMES.map((s) => (
                  <div key={s.day} className="border-l-2 border-primary pl-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted">
                      {s.type}
                    </dt>
                    <dd className="mt-1 font-serif text-lg">
                      {s.day}s · {s.time}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm text-text-muted">{CHURCH_INFO.address}</p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(CHURCH_INFO.address)}`}
                className="btn btn-dark mt-8"
              >
                Get Directions
              </a>
            </div>
          </div>
        </section>

        {/* Ways to get involved */}
        <section className="pb-24 lg:pb-32">
          <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
            <span className="ribbon">Get Involved</span>
            <h2 className="mt-6 text-5xl font-bold sm:text-6xl lg:text-7xl">
              Find Your Place
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-text-secondary">
              Connect with people, use your gifts, and grow deeper in your faith.
            </p>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {INVOLVED.map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group relative block aspect-[7/10] overflow-hidden bg-ink"
                >
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="font-serif text-3xl leading-tight">
                      {card.title}
                    </p>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em]">
                      {card.link} <Arrow />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* This week — terracotta textured */}
        <section id="this-week" className="texture bg-terracotta">
          <span id="groups" className="block -translate-y-20" aria-hidden />
          <span id="events" className="block -translate-y-20" aria-hidden />
          <div className="mx-auto max-w-7xl px-5 py-24 text-center sm:px-8 lg:py-32">
            <span className="ribbon ribbon-light">This Week</span>
            <h2 className="mt-6 text-5xl font-bold sm:text-6xl lg:text-7xl">
              Worship. Pray. Grow.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
              Gatherings and groups meeting throughout the week — in person and
              online.
            </p>

            <div className="mt-14 grid gap-6 text-left md:grid-cols-3">
              {GROUPS.map((g) => (
                <article
                  key={g.id}
                  className="flex flex-col bg-white p-7 text-ink shadow-lg"
                >
                  <span className="self-start rounded-full bg-accent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em]">
                    {g.category}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-normal leading-snug tracking-normal">
                    {g.name}
                  </h3>
                  <p className="mt-3 flex-1 text-[15px] text-text-secondary">
                    {g.description}
                  </p>
                  <div className="mt-6 border-t border-surface-border pt-4 font-mono text-xs uppercase tracking-[0.08em] text-text-muted">
                    <p>
                      {g.day} · {g.time}
                    </p>
                    <p className="mt-1">{g.location}</p>
                    <p className="mt-1">Led by {g.leader}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Give — split image / sky panel */}
        <section className="grid lg:grid-cols-2">
          <div className="relative min-h-[360px]">
            <Image
              src="/images/placeholders/give.jpg"
              alt="Palace Church serving the Stoughton community"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="texture bg-sky flex items-center px-5 py-20 sm:px-12 lg:py-28">
            <div className="mx-auto w-full max-w-md bg-white p-8 text-center shadow-xl sm:p-10">
              <span className="ribbon">Generosity</span>
              <h2 className="mt-6 text-4xl font-bold sm:text-5xl">
                Support the Mission
              </h2>
              <p className="mt-5 text-text-secondary">
                Every gift helps us reach our city, care for families in need,
                and make room for more people to meet Jesus.
              </p>
              <Link href="/give" className="btn btn-solid mt-8 w-full">
                Give Online <Arrow />
              </Link>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                Secure · One-time or recurring
              </p>
            </div>
          </div>
        </section>

        {/* Ministries */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="text-center">
              <span className="ribbon">Our Ministries</span>
              <h2 className="mt-6 text-5xl font-bold sm:text-6xl lg:text-7xl">
                Something for Everyone
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-text-secondary">
                From kids to young adults to prayer warriors — there&apos;s a
                team waiting for you.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MINISTRIES.map((m) => (
                <Link
                  key={m.slug}
                  href={`/ministries/${m.slug}`}
                  className="group flex flex-col bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <h3 className="font-serif text-2xl font-normal tracking-normal">
                    {m.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-primary">
                    {m.meetingInfo}
                  </p>
                  <p className="mt-4 flex-1 text-[15px] text-text-secondary">
                    {m.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] transition group-hover:text-primary">
                    Learn more <Arrow />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Marquee */}
        <section
          aria-label="Weekly schedule highlights"
          className="overflow-hidden border-y border-surface-border py-8"
        >
          <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
            {marqueeItems.map((item, i) => (
              <span key={i} className="flex items-center gap-10">
                <span className="text-4xl font-bold text-primary sm:text-6xl">
                  {item}
                </span>
                <span className="text-4xl text-primary/60 sm:text-5xl" aria-hidden>
                  ✝
                </span>
              </span>
            ))}
          </div>
        </section>

        {/* App download */}
        <section className="overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
            <div>
              <span className="ribbon">The Palace App</span>
              <h2 className="mt-7 text-5xl font-bold sm:text-6xl">
                Take Palace Church With You
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-text-secondary">
                Watch messages, follow devotionals and discipleship challenges,
                send prayer requests, and stay in the loop on everything
                happening at church — all from your phone.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href={APP_LINKS.appStore} className="btn btn-solid">
                  App Store
                </a>
                <a href={APP_LINKS.googlePlay} className="btn btn-dark">
                  Google Play
                </a>
              </div>
            </div>
            <div className="polaroid tilt-right mx-auto w-full max-w-md">
              <div className="relative aspect-[10/11]">
                <Image
                  src="/images/placeholders/app.jpg"
                  alt="The Palace Church app on a phone"
                  fill
                  sizes="(min-width: 1024px) 35vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Closing call to action */}
        <section id="serve" className="relative isolate overflow-hidden">
          <Image
            src="/images/placeholders/closing.jpg"
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-black/55" />
          <div className="mx-auto max-w-4xl px-5 py-28 text-center text-white sm:py-36">
            <h2 className="text-5xl font-bold sm:text-6xl lg:text-7xl">
              There&apos;s Room for You Here
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/85">
              Serve on a team, lead a group, or simply reach out and say hello —
              we&apos;d love to meet you.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href={`mailto:${CHURCH_INFO.email}?subject=I%27d%20like%20to%20volunteer`}
                className="btn btn-light"
              >
                Become a Volunteer
              </a>
              <a href={`mailto:${CHURCH_INFO.email}`} className="btn btn-sky">
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
