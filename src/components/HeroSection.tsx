"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ServiceCountdown from "@/components/ServiceCountdown";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(videoRef.current.muted);
  };

  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10">
        {reduceMotion ? (
          <div
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: "url(/images/placeholders/hero.jpg)" }}
          />
        ) : (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="/images/placeholders/hero.jpg"
          >
            <source src="/videos/hero-loop.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-black/55" />
      </div>

      {!reduceMotion && (
        <button
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white hover:text-ink"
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
            <path d="M11 5 6 9H2v6h4l5 4V5Z" />
            {muted ? (
              <>
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </>
            ) : (
              <>
                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                <path d="M18.5 5.5a9 9 0 0 1 0 13" />
              </>
            )}
          </svg>
        </button>
      )}

      <div className="mx-auto flex min-h-[78vh] max-w-5xl flex-col items-center justify-center px-5 py-28 text-center sm:min-h-[720px]">
        <span className="ribbon ribbon-light">Welcome to Palace Church</span>
        <h1 className="mt-7 text-[44px] font-bold text-white sm:text-7xl lg:text-[96px]">
          There&apos;s a Seat Saved for You
        </h1>
        <p className="mt-6 font-serif text-lg italic text-white/90 sm:text-2xl">
          Sundays at 10:00 AM in Stoughton, MA — come as you are.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="#new-here" className="btn btn-light">
            Plan Your Visit
          </Link>
          <Link href="/sermons" className="btn btn-sky">
            Watch Online
          </Link>
        </div>
      </div>

      <ServiceCountdown />
    </section>
  );
}
