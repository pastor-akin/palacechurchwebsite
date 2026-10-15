"use client";

import { useEffect, useState } from "react";

// Main service: Sunday 10:00 AM, about 2 hours long, Stoughton (Eastern time).
const SERVICE_DAY = 0; // Sunday
const SERVICE_HOUR = 10;
const SERVICE_LENGTH_MS = 2 * 60 * 60 * 1000;

type Parts = { days: number; hours: number; minutes: number; seconds: number };
type State = { live: true } | { live: false; parts: Parts };

function computeState(): State {
  // A Date whose local fields read as the current Eastern wall-clock time.
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "America/New_York" })
  );
  const target = new Date(now);
  target.setDate(now.getDate() + ((SERVICE_DAY - now.getDay() + 7) % 7));
  target.setHours(SERVICE_HOUR, 0, 0, 0);

  const sinceStart = now.getTime() - target.getTime();
  if (sinceStart >= 0 && sinceStart < SERVICE_LENGTH_MS) return { live: true };
  if (sinceStart >= 0) target.setDate(target.getDate() + 7);

  let diff = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const days = Math.floor(diff / 86400);
  diff -= days * 86400;
  const hours = Math.floor(diff / 3600);
  diff -= hours * 3600;
  const minutes = Math.floor(diff / 60);
  const seconds = diff - minutes * 60;
  return { live: false, parts: { days, hours, minutes, seconds } };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function ServiceCountdown() {
  // Render nothing time-specific on the server so hydration always matches.
  const [state, setState] = useState<State | null>(null);

  useEffect(() => {
    setState(computeState());
    const t = setInterval(() => setState(computeState()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="texture bg-sky">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-4 text-center">
        {state?.live ? (
          <p className="text-[15px] font-medium">
            Sunday service is happening right now — come on in, or{" "}
            <a href="/sermons" className="font-bold underline underline-offset-4">
              watch online
            </a>
            .
          </p>
        ) : (
          <>
            <p className="text-[15px] font-medium">Next Sunday service in</p>
            <p
              className="font-mono text-sm uppercase tracking-[0.12em]"
              aria-live="off"
            >
              {state ? (
                <>
                  {pad(state.parts.days)} days <span className="mx-1.5">:</span>
                  {pad(state.parts.hours)} hrs <span className="mx-1.5">:</span>
                  {pad(state.parts.minutes)} min <span className="mx-1.5">:</span>
                  {pad(state.parts.seconds)} sec
                </>
              ) : (
                <>Sunday · 10:00 AM</>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
