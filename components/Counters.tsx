"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  BookOpenText,
  BusFront,
  CakeSlice,
  CalendarDays,
  Camera,
  Coffee,
  GraduationCap,
  ListChecks,
  MessageCircleReply,
  MoonStar,
  type LucideIcon,
} from "lucide-react";
import AnimatedNumber from "@/components/AnimatedNumber";
import {
  calculateCountdowns,
  CountdownSummary,
  formatDateLabel,
  LAST_DAY_SEMESTER,
} from "@/lib/countdown";

interface StatCard {
  label: string;
  value: number;
  icon: LucideIcon;
  trailing?: string;
  note?: string;
  whisper: string;
}

export default function Counters() {
  const [countdowns] = useState<CountdownSummary>(() => calculateCountdowns());

  const statCards: StatCard[] = [
    {
      label: "Last chai at the canteen",
      value: countdowns.lastChaiLeft,
      icon: Coffee,
      trailing: "left",
      whisper: "each one, one less",
    },
    {
      label: "Times you'll hear roll call or Send Hive Code to absent friends",
      value: countdowns.rollCallsLeft,
      icon: ListChecks,
      trailing: "left",
      whisper: "one day they stop calling your name here",
    },
    {
      label: "Final moments between lectures",
      value: countdowns.ridesHomeLeft,
      icon: BusFront,
      trailing: "left",
      whisper: "same spaces, fewer chances left",
    },
    {
      label: "Group photos not yet taken",
      value: countdowns.groupPhotosStillToHappen,
      icon: Camera,
      note: "still to happen",
      whisper: "some will be blurry and still perfect",
    },
    {
      label: "Times you'll say see you tomorrow ",
      value: countdowns.timesYoullSaySeeYouTomorrow,
      icon: MessageCircleReply,
      trailing: "left",
      whisper: "and mean it",
    },
  ];

  if (countdowns.birthdaysLeft > 0) {
    statCards.splice(5, 0, {
      label: "Birthdays left to celebrate together",
      value: countdowns.birthdaysLeft,
      icon: CakeSlice,
      trailing: "left",
      whisper: "cake crumbs count too",
    });
  } else {
    statCards.push({
      label: "Calendar pages before the last day",
      value: countdowns.daysToLastDay,
      icon: CalendarDays,
      trailing: "left",
      whisper: "one more page, one less chance",
    });
  }

  return (
    <div className="space-y-8 md:space-y-10">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="paper-card torn-paper px-6 py-8 md:px-10 md:py-10"
      >
        <div className="grid gap-10 md:grid-cols-[1.25fr_0.75fr] md:items-end">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="eyebrow">Final semester, Batch 2022-2026</p>
              <h2 className="handwritten text-6xl leading-tight text-[color:var(--accent-clay)] md:text-7xl lg:text-8xl">
                The days you&apos;ll miss later
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-[color:var(--ink-soft)] md:text-lg">
                Nobody told you the ordinary days would turn into the ones you
                carry forever.
              </p>
            </div>

            <div className="rounded-[2rem] border border-[color:rgba(255,255,255,0.8)] bg-[color:rgba(255,252,247,0.82)] px-6 py-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
              <div className="flex items-center gap-3 text-[color:var(--accent-rose)]">
                <MoonStar className="h-5 w-5" strokeWidth={1.8} />
                <p className="handwritten text-2xl leading-snug md:text-3xl">
                  Nights before everything changes
                </p>
              </div>
              <div className="mt-4 flex items-end gap-3 text-[color:var(--ink-dark)]">
                <span className="metric-value">
                  {countdowns.nightsBeforeEverythingChanges}
                </span>
                <span className="pb-2 text-xs uppercase tracking-[0.35em] text-[color:var(--ink-soft)]">
                  days
                </span>
              </div>
              <p className="whisper mt-4">
                You won&apos;t know which one is the last normal evening until
                it becomes one.
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="polaroid-note rotate-[-2deg]">
              <div className="flex items-center gap-2.5 text-[color:var(--accent-amber)]">
                <CalendarDays className="h-5 w-5 shrink-0" strokeWidth={1.8} />
                <p className="handwritten text-xl md:text-2xl">
                  Days since it all began
                </p>
              </div>
              <p className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-[color:var(--ink-dark)] md:text-5xl">
                <AnimatedNumber
                  value={countdowns.daysSinceItAllBegan}
                  duration={1.4}
                />
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[color:var(--ink-soft)]">
                Since {formatDateLabel(new Date(2022, 5, 24))}
              </p>
            </div>

            <div className="polaroid-note rotate-[1.5deg]">
              <div className="flex items-center gap-2 text-[color:var(--ink-soft)]">
                <BookOpenText className="h-4 w-4" strokeWidth={1.8} />
                <p className="eyebrow !tracking-[0.22em]">Last lecture</p>
              </div>
              <p className="mt-3 text-xl font-semibold text-[color:var(--ink-dark)] md:text-2xl">
                {countdowns.lastLectureDateLabel}
              </p>
              <p className="whisper mt-2">
                {countdowns.lastLectureDaysAway > 0
                  ? `${countdowns.lastLectureDaysAway} days until the last attendance you can still complain about.`
                  : "It already slipped into memory."}
              </p>
            </div>

            <div className="polaroid-note rotate-[-1deg]">
              <div className="flex items-center gap-2 text-[color:var(--ink-soft)]">
                <GraduationCap className="h-4 w-4" strokeWidth={1.8} />
                <p className="eyebrow !tracking-[0.22em]">Last day</p>
              </div>
              <p className="mt-3 text-xl font-semibold text-[color:var(--ink-dark)] md:text-2xl">
                {formatDateLabel(LAST_DAY_SEMESTER)}
              </p>
              <p className="whisper mt-2">
                It keeps arriving whether you are ready or not.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="paper-card torn-paper px-6 py-8 md:px-8 md:py-10"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
          <div>
            <h3 className="handwritten text-3xl leading-tight text-[color:var(--accent-clay)] md:text-4xl">
              How much is already a memory
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[color:var(--ink-soft)]">
              From {formatDateLabel(new Date(2026, 0, 27))} to{" "}
              {formatDateLabel(LAST_DAY_SEMESTER)}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--ink-soft)]">
              held already
            </p>
            <p className="mt-1 text-4xl font-semibold tracking-[-0.05em] text-[color:var(--accent-clay)]">
              {countdowns.progressPercentage}%
            </p>
          </div>
        </div>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${countdowns.progressPercentage}%` }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="memory-progress mt-7"
        >
          <div className="memory-progress-fill" />
        </motion.div>

        <div className="mt-6 flex flex-col gap-2 text-sm leading-relaxed text-[color:var(--ink-soft)] md:flex-row md:items-center md:justify-between">
          <span className="font-medium">
            {countdowns.daysElapsed} days already folded away.
          </span>
          <span className="font-medium">
            {countdowns.totalDays - countdowns.daysElapsed} still warm in your
            hands.
          </span>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      >
        {statCards.map((item, index) => (
          <motion.article
            key={item.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26 + index * 0.05, duration: 0.45 }}
            className="paper-card stat-card torn-paper"
          >
            <div className="flex items-start gap-2.5 text-[color:var(--accent-rose)]">
              <item.icon
                className="mt-0.5 h-4 w-4 shrink-0 flex-none"
                strokeWidth={2}
              />
              <p className="font-[var(--font-display)] text-[1.35rem] leading-[1.3] tracking-[-0.012em] font-semibold italic text-[color:var(--ink-dark)] md:text-[1.5rem]">
                {item.label}
              </p>
            </div>
            <div className="mt-5 flex-grow" />
            <div className="mt-3 flex items-end gap-2.5 text-[color:var(--ink-dark)]">
              <AnimatedNumber
                value={item.value}
                className="text-[3.15rem] font-bold leading-none tracking-[-0.06em] md:text-[3.8rem]"
              />
              {item.trailing ? (
                <span className="pb-1 text-sm uppercase tracking-[0.22em] text-[color:var(--ink-soft)] md:text-[0.95rem]">
                  {item.trailing}
                </span>
              ) : null}
            </div>
            {item.note ? (
              <p className="mt-3 text-sm uppercase tracking-[0.24em] text-[color:var(--accent-amber)] md:text-[0.95rem]">
                {item.note}
              </p>
            ) : null}
            <p className="mt-4 font-[var(--font-display)] text-[1rem] leading-[1.55] italic text-[color:var(--ink-dark)] opacity-85 md:text-[1.05rem]">
              {item.whisper}
            </p>
          </motion.article>
        ))}
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.55 }}
        className="paper-card torn-paper px-6 py-8 md:px-8 md:py-10"
      >
        <div className="mb-7 space-y-2">
          <div className="flex items-center gap-3 text-[color:var(--accent-clay)]">
            <GraduationCap className="h-6 w-6" strokeWidth={1.8} />
            <h3 className="handwritten text-4xl md:text-5xl">The Lasts</h3>
          </div>
          <p className="text-sm leading-relaxed text-[color:var(--ink-soft)]">
            Watching the already happened items pile up is the whole point.
          </p>
        </div>

        <div className="space-y-3">
          {countdowns.lasts.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1.5 border-b border-[color:rgba(120,90,76,0.14)] pb-3 last:border-b-0 last:pb-0 md:flex-row md:items-center md:justify-between"
            >
              <p className="text-base leading-relaxed text-[color:var(--ink-dark)]">
                {item.label}
              </p>
              <p className="handwritten text-2xl text-[color:var(--accent-rose)]">
                {item.status}
              </p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
