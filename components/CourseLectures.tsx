"use client";

import { motion } from "framer-motion";
import { BookOpenText, ScanSearch, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { getLectureDetails } from "@/lib/countdown";

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const COURSE_ICONS = {
  "book-open": BookOpenText,
  scan: ScanSearch,
  shield: ShieldCheck,
} as const;

export default function CourseLectures() {
  const [courses] = useState(() => getLectureDetails());

  return (
    <section className="paper-card torn-paper px-6 py-8 md:px-8 md:py-10">
      <div className="space-y-3 md:space-y-4">
        <p className="eyebrow">Attendance Sheet</p>
        <h2 className="handwritten text-4xl leading-tight text-[color:var(--accent-clay)] md:text-5xl">
          The lectures still left to sit through
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-[color:var(--ink-soft)] md:text-base">
          Counted against the current timetable, with tests, holidays, and event
          days already taken out of the story.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12 },
          },
        }}
        className="mt-8 grid gap-5 md:gap-6 md:grid-cols-3"
      >
        {courses.map((course) => {
          const CourseIcon = COURSE_ICONS[course.icon];

          return (
            <motion.article
              key={course.code}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="relative overflow-hidden rounded-[1.8rem] border border-[color:rgba(120,90,76,0.14)] bg-[color:rgba(255,250,242,0.92)] p-6 shadow-[0_18px_40px_rgba(113,76,61,0.08)] flex flex-col min-h-[14rem]"
            >
              <div
                className="absolute inset-x-6 top-4 h-2 rounded-full opacity-85"
                style={{ backgroundColor: course.accent }}
              />
              <div className="pt-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--ink-soft)] font-medium">
                      {course.code}
                    </p>
                    <p className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-[color:var(--ink-dark)] md:text-5xl">
                      {course.lecturesRemaining}
                    </p>
                  </div>
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[color:rgba(120,90,76,0.14)] bg-[color:rgba(255,255,255,0.65)]"
                    style={{ color: course.accent }}
                  >
                    <CourseIcon className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                </div>

                <p className="mt-5 text-base leading-snug text-[color:var(--ink-dark)] font-medium">
                  {course.name}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[color:rgba(120,90,76,0.14)] pt-4 text-xs text-[color:var(--ink-soft)] gap-2">
                  <span className="font-medium">
                    {course.daysOfWeek.map((day) => DAY_LABELS[day]).join(", ")}
                  </span>
                  <span className="font-medium">
                    {course.lecturesPerWeek}/week
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
