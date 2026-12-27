import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import BuyBar from "@/components/courses/BuyBar";
import PoseScene from "@/components/courses/PoseScene";
import Ridges from "@/components/courses/Ridges";
import {
  courses,
  formatPrice,
  formatTotalDuration,
  getBuyUrl,
  getCourse,
  getLessons,
  toSeconds,
} from "@/data/courses";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const course = getCourse((await params).slug);
  if (!course) return {};

  const url = `/courses/${course.slug}`;
  const title = `${course.title} Course`;
  const description = `${course.tagline} ${course.description}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: "Yog Shala", title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

const buySteps = [
  "Message us on WhatsApp to confirm your course.",
  "We reply with payment details.",
  "Once you have paid, we send access to your Google account.",
];

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const course = getCourse((await params).slug);
  if (!course) notFound();

  const pairedCourse = course.pairsWith && getCourse(course.pairsWith.slug);
  const lessons = getLessons(course);
  const longestLesson = Math.max(...lessons.map((lesson) => toSeconds(lesson.duration)));
  const price = formatPrice(course.priceInr);
  const buyUrl = getBuyUrl(course);
  const facts = [`${lessons.length} videos`, formatTotalDuration(course), course.format];

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-pine-900 text-white">
          <Ridges className="h-1/2" />
          <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 pt-6 pb-12 lg:pb-16">
            <Link
              href="/courses"
              className="group inline-flex items-center gap-2 py-2 text-sm text-white/80 hover:text-white transition-colors"
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 12H5m6-6l-6 6 6 6" />
              </svg>
              All courses
            </Link>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h1 className="text-balance font-display text-5xl sm:text-6xl font-semibold tracking-tight leading-[1.02]">
                  {course.title}
                </h1>
                <p className="mt-5 max-w-lg text-xl text-white/85 leading-relaxed">
                  {course.tagline}
                </p>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base text-white/85">
                  {facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a
                    data-buy
                    href={buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-clay-600 text-white font-medium rounded-lg hover:bg-clay-500 transition-colors"
                  >
                    Buy on WhatsApp
                  </a>
                  <p>
                    <span className="block font-display text-3xl font-semibold leading-tight">
                      {price}
                    </span>
                    <span className="block text-sm text-white/80">One-time payment</span>
                  </p>
                </div>
              </div>
              <PoseScene
                pose={course.pose}
                animate="always"
                className="w-full max-w-md lg:max-w-none mx-auto"
              />
            </div>
          </div>
        </section>

        <section aria-label="Why this course" className="bg-surface border-b border-hairline">
          <ul className="max-w-[1120px] mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 md:grid-cols-3 gap-10">
            {course.highlights.map((highlight) => (
              <li key={highlight.title}>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {highlight.title}
                </h2>
                <p className="mt-3 text-base text-ink-soft leading-relaxed">{highlight.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="lessons-heading"
          className="max-w-[1120px] mx-auto px-4 sm:px-6 py-16 sm:py-24"
        >
          <h2
            id="lessons-heading"
            className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-ink"
          >
            What you will practise
          </h2>
          <p className="mt-4 max-w-2xl text-fluid-body text-ink-soft leading-relaxed">
            {course.description}
          </p>

          <div className="mt-12 space-y-14">
            {course.modules.map((courseModule) => (
              <div
                key={courseModule.title}
                className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-x-12 gap-y-4 items-start"
              >
                <div className="lg:sticky lg:top-24">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-pine-700">
                    {courseModule.title}
                  </h3>
                  {courseModule.note && (
                    <p className="mt-2 text-base text-ink-soft leading-relaxed">
                      {courseModule.note}
                    </p>
                  )}
                </div>
                <ul className="space-y-2">
                  {courseModule.lessons.map((lesson) => (
                    <li
                      key={lesson.title}
                      className="relative overflow-hidden rounded-lg border border-hairline bg-surface"
                    >
                      {/* Tint shows this lesson's length against the longest one */}
                      <span
                        aria-hidden="true"
                        className="lesson-bar absolute inset-y-0 left-0 bg-pine-100/70"
                        style={{ width: `${(toSeconds(lesson.duration) / longestLesson) * 100}%` }}
                      />
                      <span className="relative flex items-baseline justify-between gap-6 px-5 py-4">
                        <span className="text-base font-medium text-ink">{lesson.title}</span>
                        <span className="text-sm text-ink tabular-nums">{lesson.duration}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-pine-050 rounded-xl p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-ink">Before you begin</h2>
            <p className="mt-2 max-w-3xl text-base text-ink-soft leading-relaxed">
              {course.healthNote}
            </p>
          </div>
        </section>

        <section data-buy aria-labelledby="buying-heading" className="bg-pine-900 text-white">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2
                id="buying-heading"
                className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]"
              >
                Ready to roll out your mat?
              </h2>
              <a
                href={buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block px-8 py-4 bg-clay-600 text-white font-medium rounded-lg hover:bg-clay-500 transition-colors"
              >
                Buy on WhatsApp for {price}
              </a>
              {course.pairsWith && pairedCourse && (
                <p className="mt-8 max-w-md text-base text-white/80 leading-relaxed">
                  {course.pairsWith.reason}{" "}
                  <Link
                    href={`/courses/${pairedCourse.slug}`}
                    className="font-medium text-white underline underline-offset-4"
                  >
                    See {pairedCourse.title}
                  </Link>
                </p>
              )}
            </div>
            <ol className="space-y-6">
              {buySteps.map((step, i) => (
                <li key={step} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 shrink-0 bg-white/10 rounded-full flex items-center justify-center font-semibold"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-1.5 text-lg text-white/90 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <SiteFooter />
      <BuyBar title={course.title} price={price} buyUrl={buyUrl} />
    </>
  );
}
