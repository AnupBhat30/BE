"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { LAST_DAY_SEMESTER } from "@/lib/countdown";

interface RemainingTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTargetDate(): Date {
  const target = new Date(LAST_DAY_SEMESTER);
  target.setHours(23, 59, 59, 999);
  return target;
}

function getRemainingTime(now: Date, target: Date): RemainingTime {
  const totalMs = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(totalMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

function pad2(value: number): string {
  return value.toString().padStart(2, "0");
}

export default function DeepLiveCountdown() {
  const target = useMemo(() => getTargetDate(), []);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const remaining = useMemo(() => getRemainingTime(now, target), [now, target]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.24, duration: 0.7 }}
      className="paper-card torn-paper px-6 py-8 md:px-10 md:py-10"
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Days", value: remaining.days.toString() },
          { label: "Hours", value: pad2(remaining.hours) },
          { label: "Minutes", value: pad2(remaining.minutes) },
          { label: "Seconds", value: pad2(remaining.seconds) },
        ].map((item) => (
          <motion.div
            key={item.label}
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="rounded-2xl border border-[rgba(120,90,76,0.14)] bg-[rgba(255,255,255,0.62)] px-3 py-4 text-center"
          >
            <p className="text-[clamp(2rem,1.3rem+2vw,3.2rem)] font-bold leading-none tracking-[-0.06em] text-[color:var(--ink-dark)] tabular-nums">
              {item.value}
            </p>
            <p className="mt-2.5 text-[0.7rem] uppercase tracking-[0.2em] text-[color:var(--ink-soft)] md:text-[0.75rem]">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
