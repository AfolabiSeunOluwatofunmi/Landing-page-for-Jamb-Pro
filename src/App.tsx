import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Smartphone,
  Target,
  Timer,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  BENEFITS,
  CTA_URL,
  HOW_IT_WORKS_STEPS,
  PAIN_POINTS,
  PROMISE_ITEMS,
  SUBJECTS,
  type SubjectTrack,
} from './data/landingData';
import { CbtPhoneMockup } from './components/CbtPhoneMockup';
import { FaqAccordion } from './components/FaqAccordion';
import { Reveal } from './components/Reveal';
import { SafeImage } from './components/SafeImage';

const HERO_STUDENTS_IMAGE = '/src/assets/images/hero_nigerian_students_1797675150927.jpg';
const STUDY_GROUP_IMAGE = '/src/assets/images/encouragement_study_group_1797675150915.jpg';

const TRACK_OPTIONS: SubjectTrack[] = ['All', 'Science', 'Art', 'Commercial'];

function getBenefitIcon(id: string) {
  switch (id) {
    case 'format':
      return Timer;
    case 'instant':
      return Zap;
    case 'phone':
      return Smartphone;
    case 'anytime':
      return MapPin;
    case 'weak':
    default:
      return TrendingUp;
  }
}

function getPainPointIcon(id: string) {
  switch (id) {
    case 'timer':
      return Clock;
    case 'computer':
      return Smartphone;
    case 'score':
    default:
      return Target;
  }
}

export default function App() {
  const [selectedTrack, setSelectedTrack] = useState<SubjectTrack>('All');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#0A1931] pb-20 md:pb-0">
      {/* 1. TOP BAR */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A1931]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap text-left text-base font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:text-lg"
            aria-label="JAMB Pass Pro — back to top"
          >
            <GraduationCap className="h-6 w-6 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span>JAMB Pass Pro</span>
          </button>

          <a
            href={CTA_URL}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#0A1931] transition-colors duration-150 hover:bg-[#C19D2B] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5 sm:text-sm"
          >
            Start Free
          </a>
        </div>
      </header>

      <main>
        {/* 2. HERO SECTION - HOOK IN 3 SECONDS */}
        <section className="relative overflow-hidden bg-[#0A1931] text-white">
          {/* Subtle atmospheric gold radial glow */}
          <div
            className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Copy Column */}
              <div className="text-center lg:col-span-6 lg:text-left">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#D4AF37] sm:text-sm">
                  <span aria-hidden="true">🇳🇬</span>
                  <span>FOR JAMB 2027 STUDENTS</span>
                </p>

                <h1 className="mt-3 text-[2.25rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                  Writing JAMB 2027?
                </h1>

                <p className="mt-2.5 text-xl font-bold leading-snug text-[#D4AF37] sm:text-2xl lg:text-[1.75rem]">
                  Practice CBT Like Real Exam Hall
                </p>

                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg lg:mx-0">
                  Don’t let CBT fear reduce your score. Take a free timed test now, see your result
                  instantly, and know exactly where you stand.
                </p>

                <div className="mt-7 flex flex-col items-center gap-3 lg:items-start">
                  <a
                    href={CTA_URL}
                    className="inline-flex min-h-[56px] w-full max-w-md items-center justify-center gap-2 rounded-2xl bg-[#D4AF37] px-7 py-4 text-base font-extrabold text-[#0A1931] shadow-[0_12px_30px_rgba(212,175,55,0.28)] transition-all duration-150 hover:bg-[#C19D2B] hover:shadow-[0_14px_34px_rgba(212,175,55,0.35)] active:scale-[0.98] whitespace-nowrap sm:w-auto sm:px-9 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>START FREE CBT TEST</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </a>

                  <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-200 sm:text-sm lg:justify-start">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Check className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                      100% Free to Start
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Check className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                      No Sign-up for First Test
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Check className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                      Instant Result
                    </span>
                  </p>
                </div>

                {/* Confident Nigerian Students Visual Card */}
                <div className="mx-auto mt-8 max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#122647] shadow-[0_16px_40px_rgba(0,0,0,0.25)] lg:mx-0 lg:max-w-lg">
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <SafeImage
                      src={HERO_STUDENTS_IMAGE}
                      alt="Two confident smiling Nigerian secondary school students in navy and white uniforms practicing CBT on a smartphone"
                      loading="eager"
                      className="h-full w-full object-cover object-top"
                      containerClassName="h-full w-full"
                      fallbackTitle="Practice confidently on your phone"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-3 text-left">
                    <p className="text-xs font-medium text-slate-100 sm:text-sm">
                      Built for Nigerian students preparing with their phones
                    </p>
                    <BookOpen className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Realistic Smartphone CBT Mockup */}
              <div className="lg:col-span-6">
                <CbtPhoneMockup />
                <p className="mt-3 text-center text-xs text-slate-300">
                  Tap A, B, C, or D above to feel the real CBT screen
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PAIN POINT SECTION */}
        <section className="bg-slate-50 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-[#0A1931] sm:text-4xl">
                Be Honest With Yourself...
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-5 md:grid-cols-3 sm:mt-10 sm:gap-6">
              {PAIN_POINTS.map((item, idx) => {
                const Icon = getPainPointIcon(item.id);
                return (
                  <Reveal key={item.id} delayMs={idx * 70}>
                    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_28px_rgba(10,25,49,0.06)]">
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A1931] text-[#D4AF37]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-bold leading-snug text-[#0A1931]">
                        {item.question}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                        {item.subtext}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delayMs={120} className="mx-auto mt-9 max-w-2xl text-center">
              <p className="text-lg font-bold leading-snug text-[#0A1931] sm:text-xl">
                Reading alone is not enough. JAMB is CBT.{' '}
                <span className="text-[#9A7B16]">Practice the CBT way.</span>
              </p>
            </Reveal>
          </div>
        </section>

        {/* 4. HOW IT WORKS - 3 SIMPLE STEPS */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-[#0A1931] sm:text-4xl">
                How It Works in 3 Simple Steps
              </h2>
              <p className="mt-2.5 text-base text-slate-600 sm:text-lg">
                Start practicing right away with zero stress.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step, idx) => (
                <Reveal key={step.number} delayMs={idx * 80}>
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37] font-mono text-xl font-bold tabular-nums text-[#0A1931]">
                      {step.number}
                    </div>
                    <h3 className="text-lg font-bold text-[#0A1931] sm:text-xl">
                      {step.number}. {step.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delayMs={140} className="mt-9 text-center">
              <a
                href={CTA_URL}
                className="inline-flex min-h-[54px] w-full max-w-sm items-center justify-center gap-2 rounded-2xl bg-[#D4AF37] px-8 py-4 text-base font-extrabold text-[#0A1931] shadow-[0_10px_24px_rgba(212,175,55,0.28)] transition-all duration-150 hover:bg-[#C19D2B] active:scale-[0.98] whitespace-nowrap sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1931]"
              >
                <span>TRY IT NOW - FREE</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </section>

        {/* 5. SUBJECTS SECTION */}
        <section className="bg-slate-50 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-[#0A1931] sm:text-4xl">
                All Your JAMB Subjects Are Here
              </h2>
              <p className="mt-3 text-base text-slate-600 sm:text-lg">
                Science, Art, or Commercial - your combination is covered.
              </p>
            </Reveal>

            {/* Interactive Track Filter */}
            <div className="mt-7 flex justify-center">
              <div
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
                role="tablist"
                aria-label="Filter subjects by track"
              >
                {TRACK_OPTIONS.map((track) => {
                  const active = selectedTrack === track;
                  return (
                    <button
                      key={track}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedTrack(track)}
                      className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap sm:px-4 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                        active
                          ? 'bg-[#0A1931] text-white'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-[#0A1931]'
                      }`}
                    >
                      {track}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {SUBJECTS.map((subject) => {
                const isHighlighted =
                  selectedTrack === 'All' || subject.tracks.includes(selectedTrack);
                return (
                  <div
                    key={subject.name}
                    className={`rounded-2xl border p-4 transition-all duration-200 sm:p-5 ${
                      isHighlighted
                        ? 'border-slate-200 bg-white shadow-[0_6px_20px_rgba(10,25,49,0.05)] opacity-100'
                        : 'border-slate-200/70 bg-slate-100/70 opacity-45'
                    }`}
                  >
                    <p className="text-[15px] font-bold text-[#0A1931] sm:text-base">
                      {subject.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{subject.shortNote}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. WHY STUDENTS LOVE IT */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-[#0A1931] sm:text-4xl">
                Why Students Love It
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
              {BENEFITS.map((benefit, idx) => {
                const Icon = getBenefitIcon(benefit.id);
                const spanFull = idx === BENEFITS.length - 1;
                return (
                  <Reveal
                    key={benefit.id}
                    delayMs={idx * 60}
                    className={spanFull ? 'sm:col-span-2' : ''}
                  >
                    <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A1931] text-[#D4AF37]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="flex items-center gap-2 text-base font-bold text-[#0A1931] sm:text-lg">
                          <Check
                            className="h-4 w-4 shrink-0 text-[#9A7B16]"
                            strokeWidth={3}
                            aria-hidden="true"
                          />
                          <span>{benefit.title}</span>
                        </h3>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. ENCOURAGEMENT SECTION */}
        <section className="bg-[#0A1931] py-14 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <Reveal className="order-2 lg:order-1 lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#122647] shadow-[0_18px_45px_rgba(0,0,0,0.3)]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SafeImage
                      src={STUDY_GROUP_IMAGE}
                      alt="Three smiling Nigerian secondary school students studying together on their phones in a bright school library"
                      className="h-full w-full object-cover object-[50%_22%]"
                      containerClassName="h-full w-full"
                      fallbackTitle="Every top scorer started with one practice test"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal delayMs={90} className="order-1 text-center lg:order-2 lg:col-span-6 lg:text-left">
                <h2 className="text-[1.85rem] font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                  Your Future University Is Waiting
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
                  Every top scorer started with one practice test. Your first score is not your final
                  score. Start today, improve daily, enter exam hall with confidence.
                </p>

                <div className="mt-7">
                  <a
                    href={CTA_URL}
                    className="inline-flex min-h-[54px] w-full max-w-sm items-center justify-center gap-2 rounded-2xl bg-[#D4AF37] px-8 py-4 text-base font-extrabold text-[#0A1931] shadow-[0_12px_30px_rgba(212,175,55,0.28)] transition-all duration-150 hover:bg-[#C19D2B] active:scale-[0.98] whitespace-nowrap sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>START MY FIRST TEST</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 8. OUR PROMISE / GUARANTEE BOX - GOLD BORDER */}
        <section className="bg-slate-50 py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="rounded-3xl border-2 border-[#D4AF37] bg-white p-7 shadow-[0_12px_36px_rgba(10,25,49,0.08)] sm:p-10">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F6EED3] text-[#0A1931]">
                    <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="text-[1.65rem] font-extrabold tracking-tight text-[#0A1931] sm:text-3xl">
                    Our Promise To You
                  </h2>
                </div>

                <ul className="mx-auto mt-7 max-w-lg space-y-3.5">
                  {PROMISE_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-base font-semibold text-[#0A1931] sm:text-lg"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D4AF37] text-[#0A1931]">
                        <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mx-auto mt-7 max-w-xl border-t border-slate-200 pt-5 text-center text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                  We do not guarantee admission or a specific score. Your result depends on your
                  practice and preparation.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 9. FAQ SECTION */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mb-8 text-center">
              <h2 className="text-[1.75rem] font-extrabold tracking-tight text-[#0A1931] sm:text-4xl">
                Common Questions
              </h2>
            </Reveal>

            <Reveal delayMs={60}>
              <FaqAccordion />
            </Reveal>
          </div>
        </section>

        {/* 10. FINAL CTA SECTION - NAVY/GOLD */}
        <section className="bg-[#0A1931] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="text-[2rem] font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                Ready To Check Your Score?
              </h2>
              <p className="mt-3 text-lg font-medium text-[#D4AF37] sm:text-xl">
                It takes less than 1 minute to start.
              </p>

              <div className="mt-8">
                <a
                  href={CTA_URL}
                  className="inline-flex min-h-[60px] w-full max-w-md items-center justify-center gap-2 rounded-2xl bg-[#D4AF37] px-8 py-4 text-base font-extrabold text-[#0A1931] shadow-[0_14px_36px_rgba(212,175,55,0.3)] transition-all duration-150 hover:bg-[#C19D2B] active:scale-[0.98] whitespace-nowrap sm:w-auto sm:px-10 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>CHECK MY SCORE NOW - FREE</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 11. FOOTER */}
      <footer className="border-t border-white/10 bg-[#061020] py-8 text-center text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#D4AF37] sm:text-base">
            JAMB Pass Pro - Practice. Learn. Pass.
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Independent JAMB preparation practice platform. Not affiliated with JAMB.
          </p>
        </div>
      </footer>

      {/* STICKY BOTTOM CTA BAR - MOBILE ONLY */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#D4AF37]/30 bg-[#0A1931]/95 px-4 pt-2 backdrop-blur-md md:hidden">
        <a
          href={CTA_URL}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-extrabold text-[#0A1931] shadow-md transition-colors hover:bg-[#C19D2B] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span>START FREE CBT TEST</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
