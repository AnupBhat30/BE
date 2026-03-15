import Counters from "@/components/Counters";
import CourseLectures from "@/components/CourseLectures";
import DeepLiveCountdown from "@/components/DeepLiveCountdown";
import FloatingConfetti from "@/components/FloatingConfetti";
import { ImageGallery } from "@/components/ui/image-gallery";
import {
  COMP_KHOPCHA_PROFILE_URL,
  compKhopchaImages,
} from "@/lib/instagram-gallery";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[color:var(--background)] text-[color:var(--foreground)]">
      <FloatingConfetti />

      <main className="paper-shell relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-5 py-10 md:gap-12 md:px-8 md:py-14">
        <section className="paper-card torn-paper cute-tape px-6 py-8 md:px-10 md:py-10">
          <span className="paper-petal one" />
          <span className="paper-petal two" />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-5">
              <p className="eyebrow">PADRE Conceicao College of Engineering</p>
              <h1 className="handwritten text-6xl leading-tight text-[color:var(--accent-clay)] md:text-7xl lg:text-8xl">
                The Last Days
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[color:var(--ink-soft)] md:text-lg">
                Not a clean dashboard. More like the page you keep reopening
                because you still cannot believe it all ends on June 9, 2026.
              </p>
            </div>

            <div className="polaroid-note max-w-sm rotate-[2deg]">
              <p className="eyebrow !tracking-[0.2em]">Batch 2022-2026</p>
              <p className="mt-3 text-xl font-semibold text-[color:var(--ink-dark)] md:text-2xl">
                Keep the ordinary things.
              </p>
              <p className="whisper mt-3">
                The gate, the canteen, the attendance sheet, the ride home, the
                almost-forgotten Tuesdays. Those are the parts that stay.
              </p>
            </div>
          </div>
        </section>

        <DeepLiveCountdown />

        <Counters />

        <CourseLectures />

        <section className="paper-card torn-paper px-4 py-8 md:px-8 md:py-10">
          <ImageGallery
            images={compKhopchaImages}
            profileUrl={COMP_KHOPCHA_PROFILE_URL}
            title="Comp Khopcha"
            subtitle="A soft little wall for the class page. Right now this is wired with scrapbook-style placeholders, and the data is ready to swap to real post exports."
          />
        </section>

        <section className="paper-card torn-paper px-6 py-10 md:px-8 md:py-12">
          <p className="eyebrow">A Reflection</p>
          <blockquote className="mt-6 max-w-4xl text-xl leading-relaxed text-[color:var(--ink-dark)] md:text-2xl lg:text-3xl">
            You walked through these gates not knowing how loud the silence
            would feel on the last day. You fought deadlines, slept through
            lectures, shared food you didn&apos;t have, laughed until your
            stomach hurt. Nobody told you that ordinary Tuesday would matter
            more than any result. It still does. It always will.
          </blockquote>
        </section>

        <footer className="flex flex-col gap-3 px-1 pb-6 text-sm leading-relaxed text-[color:var(--ink-soft)] md:flex-row md:items-center md:justify-between">
          <p className="font-medium">Last updated March 15, 2026</p>
          <p className="font-medium italic">
            Made for the days that become stories later.
          </p>
        </footer>
      </main>
    </div>
  );
}
