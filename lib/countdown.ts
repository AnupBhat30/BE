const DAY_IN_MS = 1000 * 60 * 60 * 24;

function createDate(year: number, month: number, day: number): Date {
  return new Date(year, month, day, 12);
}

function atNoon(date: Date): Date {
  return createDate(date.getFullYear(), date.getMonth(), date.getDate());
}

function diffInDays(from: Date, to: Date): number {
  return Math.round((atNoon(to).getTime() - atNoon(from).getTime()) / DAY_IN_MS);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function formatDayCount(value: number): string {
  return `${value} day${value === 1 ? "" : "s"}`;
}

export const BATCH_START = createDate(2022, 5, 24);
export const SEMESTER_START = createDate(2026, 0, 27);
export const LAST_DAY_SEMESTER = createDate(2026, 5, 9);
export const LAST_EXAM_START = createDate(2026, 5, 10);
export const MITHYA_START = createDate(2026, 3, 25);
export const MITHYA_END = createDate(2026, 3, 26);

const AWAY_FROM_CAMPUS_DAYS = [
  createDate(2026, 2, 3), // Holi
  createDate(2026, 2, 19), // Gudi Padwa
  createDate(2026, 2, 21), // Id-Ul-Fitr
  createDate(2026, 2, 26), // Ram Navami
  createDate(2026, 3, 3), // Good Friday
  createDate(2026, 3, 5), // Easter
  createDate(2026, 3, 14), // Ambedkar Jayanti
  createDate(2026, 4, 1), // Mayday
  createDate(2026, 4, 28), // Bakr-Id
];

const SPECIAL_CAMPUS_DAYS = [
  createDate(2026, 1, 28), // IDEAS 2026
  createDate(2026, 2, 14), // Kurushetra 2026
  createDate(2026, 2, 28), // Academic Audit
  createDate(2026, 3, 11), // Open Day
  createDate(2026, 3, 25), // Mithya 2026
  createDate(2026, 4, 9), // Internal Test 2
  createDate(2026, 4, 23), // Annual Day
];

// Holidays, tests, and events that stop the regular lecture rhythm.
const NO_LECTURE_DAYS = [
  createDate(2026, 1, 27), // IDEAS 2026
  createDate(2026, 1, 28), // IDEAS 2026
  createDate(2026, 2, 3), // Holi
  createDate(2026, 2, 13), // Kurushetra 2026
  createDate(2026, 2, 14), // Kurushetra 2026
  createDate(2026, 2, 16),
  createDate(2026, 2, 17),
  createDate(2026, 2, 18),
  createDate(2026, 2, 19), // Gudi Padwa
  createDate(2026, 2, 20),
  createDate(2026, 2, 21), // Id-Ul-Fitr
  createDate(2026, 2, 26), // Ram Navami
  createDate(2026, 2, 27), // Academic Audit
  createDate(2026, 2, 28), // Academic Audit
  createDate(2026, 3, 3),
  createDate(2026, 3, 5),
  createDate(2026, 3, 11), // Open Day
  createDate(2026, 3, 14), // Ambedkar Jayanti
  createDate(2026, 3, 25), // Mithya 2026
  createDate(2026, 3, 26), // Mithya 2026
  createDate(2026, 4, 1), // Mayday
  createDate(2026, 4, 6),
  createDate(2026, 4, 7),
  createDate(2026, 4, 8),
  createDate(2026, 4, 9),
  createDate(2026, 4, 11), // Floating electives
  createDate(2026, 4, 14),
  createDate(2026, 4, 15),
  createDate(2026, 4, 19), // Photography Day
  createDate(2026, 4, 23), // Annual Day
  createDate(2026, 4, 25),
  createDate(2026, 4, 26),
  createDate(2026, 4, 27),
  createDate(2026, 4, 28),
  createDate(2026, 4, 29),
  createDate(2026, 5, 2),
  createDate(2026, 5, 3),
];

interface SquadBirthday {
  name: string;
  month: number;
  day: number;
}

const SQUAD_BIRTHDAYS: SquadBirthday[] = [
  // Add real squad birthdays here to surface the birthday counter.
];

function matchesDate(candidate: Date, dates: Date[]): boolean {
  const dayString = atNoon(candidate).toDateString();
  return dates.some((date) => date.toDateString() === dayString);
}

function isCampusDay(date: Date): boolean {
  const normalized = atNoon(date);

  if (normalized.getDay() === 0 || matchesDate(normalized, AWAY_FROM_CAMPUS_DAYS)) {
    return false;
  }

  if (normalized.getDay() === 6) {
    return matchesDate(normalized, SPECIAL_CAMPUS_DAYS);
  }

  return true;
}

function isLectureDay(date: Date, courseDays: number[]): boolean {
  const normalized = atNoon(date);
  return (
    courseDays.includes(normalized.getDay()) && !matchesDate(normalized, NO_LECTURE_DAYS)
  );
}

function eachDateBetween(start: Date, end: Date, predicate: (date: Date) => boolean) {
  const dates: Date[] = [];
  const current = atNoon(start);

  while (current <= end) {
    if (predicate(current)) {
      dates.push(new Date(current));
    }
    current.setDate(current.getDate() + 1);
  }

  return dates;
}

interface CourseSchedule {
  name: string;
  code: string;
  icon: "shield" | "scan" | "book-open";
  daysOfWeek: number[];
  lecturesPerWeek: number;
  accent: string;
}

const COURSE_SCHEDULES: CourseSchedule[] = [
  {
    name: "Cryptography Techniques for Network Security",
    code: "CE810",
    icon: "shield",
    daysOfWeek: [1, 3, 5],
    lecturesPerWeek: 3,
    accent: "#cf8b6a",
  },
  {
    name: "Pattern Recognition",
    code: "CE822",
    icon: "scan",
    daysOfWeek: [1, 3, 5],
    lecturesPerWeek: 3,
    accent: "#c27d7a",
  },
  {
    name: "Applications of Artificial Intelligence",
    code: "CEAM-05",
    icon: "book-open",
    daysOfWeek: [3, 5],
    lecturesPerWeek: 2,
    accent: "#d3a05f",
  },
];

export interface LastMilestone {
  label: string;
  status: string;
}

export interface CountdownSummary {
  daysToLastDay: number;
  daysToLastExam: number;
  daysToMithya: number;
  lastChaiLeft: number;
  rollCallsLeft: number;
  ridesHomeLeft: number;
  groupPhotosStillToHappen: number;
  nightsBeforeEverythingChanges: number;
  birthdaysLeft: number;
  timesYoullSaySeeYouTomorrow: number;
  progressPercentage: number;
  daysElapsed: number;
  totalDays: number;
  daysSinceItAllBegan: number;
  lastLectureDaysAway: number;
  lastLectureDateLabel: string;
  lasts: LastMilestone[];
}

export function formatDateLabel(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function getBirthdaysLeft(today: Date): number {
  return SQUAD_BIRTHDAYS.filter(({ month, day }) => {
    const birthdayThisYear = createDate(2026, month, day);
    return birthdayThisYear >= today && birthdayThisYear <= LAST_DAY_SEMESTER;
  }).length;
}

function getLastLectureDate(today: Date): Date | null {
  let lastLecture: Date | null = null;

  COURSE_SCHEDULES.forEach((course) => {
    const lectureDates = eachDateBetween(today, LAST_DAY_SEMESTER, (date) =>
      isLectureDay(date, course.daysOfWeek),
    );

    const finalLecture = lectureDates.at(-1);
    if (!finalLecture) {
      return;
    }

    if (!lastLecture || finalLecture > lastLecture) {
      lastLecture = finalLecture;
    }
  });

  return lastLecture;
}

export function calculateCountdowns(): CountdownSummary {
  const today = atNoon(new Date());
  const daysToLastDay = Math.max(0, diffInDays(today, LAST_DAY_SEMESTER));
  const daysToLastExam = Math.max(0, diffInDays(today, LAST_EXAM_START));
  const daysToMithya = Math.max(0, diffInDays(today, MITHYA_START));

  const campusDates = eachDateBetween(today, LAST_DAY_SEMESTER, isCampusDay);
  const lecturesByCode = calculateLecturesRemaining(today);
  const rollCallsLeft = Object.values(lecturesByCode).reduce(
    (total, lectures) => total + lectures,
    0,
  );

  const totalDays = Math.max(1, diffInDays(SEMESTER_START, LAST_DAY_SEMESTER));
  const daysElapsed = clamp(diffInDays(SEMESTER_START, today), 0, totalDays);
  const progressPercentage = Math.round((daysElapsed / totalDays) * 100);
  const daysSinceItAllBegan = Math.max(0, diffInDays(BATCH_START, today) + 1);
  const lastLectureDate = getLastLectureDate(today);
  const lastLectureDaysAway = lastLectureDate
    ? Math.max(0, diffInDays(today, lastLectureDate))
    : 0;
  const mithyaStatus =
    today > MITHYA_END
      ? "already happened"
      : today >= MITHYA_START
        ? "happening now"
        : `${formatDayCount(daysToMithya)} away`;

  const lasts: LastMilestone[] = [
    { label: "Last first day", status: "already happened" },
    { label: "Mithya 2026", status: mithyaStatus },
    {
      label: "Last exam",
      status:
        daysToLastExam === 0 ? "already happened" : `${formatDayCount(daysToLastExam)} away`,
    },
    {
      label: "Last lecture",
      status:
        lastLectureDate && lastLectureDaysAway > 0
          ? `${formatDayCount(lastLectureDaysAway)} away`
          : "already happened",
    },
    { label: "Last day", status: formatDateLabel(LAST_DAY_SEMESTER) },
  ];

  return {
    daysToLastDay,
    daysToLastExam,
    daysToMithya,
    lastChaiLeft: campusDates.length,
    rollCallsLeft,
    ridesHomeLeft: campusDates.length,
    groupPhotosStillToHappen: Math.max(1, Math.ceil(campusDates.length / 8)),
    nightsBeforeEverythingChanges: daysToLastDay,
    birthdaysLeft: getBirthdaysLeft(today),
    timesYoullSaySeeYouTomorrow: Math.max(0, campusDates.length - 1),
    progressPercentage,
    daysElapsed,
    totalDays,
    daysSinceItAllBegan,
    lastLectureDaysAway,
    lastLectureDateLabel: lastLectureDate ? formatDateLabel(lastLectureDate) : "already happened",
    lasts,
  };
}

export function getMoodQuote(): string {
  const quotes = [
    "Nobody warned you the ordinary days would be the ones you miss the most.",
    "Someday even this chaos will sound gentle in your head.",
    "The last semester teaches nostalgia before it teaches goodbye.",
    "You are living inside the memories you will replay later.",
    "One day this whole campus will feel like a voice note from another life.",
  ];
  return quotes[Math.floor(Math.random() * quotes.length)];
}

export function getEngineeringJoke(): string {
  const jokes = [
    "The timetable was complicated. Missing this place later will be simple.",
    "Every deadline felt urgent. None of them turned out more important than the people.",
    "You spent years debugging code and somehow still never learned to debug goodbye.",
    "Attendance was limited. The memories refused to be.",
    "The syllabus ended on time. The aftertaste probably will not.",
  ];
  return jokes[Math.floor(Math.random() * jokes.length)];
}

export function getMemoriesFromStorage(): string[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem("college_memories");
  return stored ? JSON.parse(stored) : [];
}

export function addMemoryToStorage(memory: string): void {
  if (typeof window === "undefined") return;
  const memories = getMemoriesFromStorage();
  memories.push(memory);
  localStorage.setItem("college_memories", JSON.stringify(memories));
}

export function getRandomMemory(): string | null {
  const memories = getMemoriesFromStorage();
  if (memories.length === 0) return null;
  return memories[Math.floor(Math.random() * memories.length)];
}

export function calculateLecturesRemaining(today = atNoon(new Date())) {
  const lecturesByCode: Record<string, number> = {};

  COURSE_SCHEDULES.forEach((course) => {
    lecturesByCode[course.code] = eachDateBetween(today, LAST_DAY_SEMESTER, (date) =>
      isLectureDay(date, course.daysOfWeek),
    ).length;
  });

  return lecturesByCode;
}

export function getLectureDetails() {
  const lecturesByCode = calculateLecturesRemaining();

  return COURSE_SCHEDULES.map((course) => ({
    ...course,
    lecturesRemaining: lecturesByCode[course.code] || 0,
  }));
}
