import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import PoseScene from "@/components/courses/PoseScene";
import Ridges from "@/components/courses/Ridges";
import { courses, formatPrice, formatTotalDuration, getLessons } from "@/data/courses";

const title = "Online Courses";
const description =
  "Video courses from Sthiram Yoga Shala in Rishikesh: lower back strengthening, core workouts, and handstand foundations to practise at home.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/courses" },
  openGraph: { type: "website", url: "/courses", siteName: "Yog Shala", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function CoursesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-clay-600">
              Online Courses
            </span>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-ink">
              Practise with us, wherever you are
            </h1>
            <p className="mt-4 text-fluid-body text-ink-soft leading-relaxed">
              Short, guided video lessons from our shala in Rishikesh. Choose a course, pay once,
              and practise at your own pace.
            </p>
          </div>

          <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <li
                key={course.slug}
                className="group relative flex flex-col bg-surface rounded-2xl border border-hairline shadow-soft overflow-hidden transition-shadow hover:shadow-soft-lg focus-within:ring-2 focus-within:ring-clay-600"
              >
                <div className="relative bg-pine-900 px-6 pt-6 overflow-hidden">
                  <Ridges className="h-2/3" />
                  <PoseScene pose={course.pose} animate="hover" className="relative mx-auto h-52" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-ink-soft">
                    {getLessons(course).length} videos · {formatTotalDuration(course)}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="outline-none after:absolute after:inset-0"
                    >
                      {course.title}
                    </Link>
                  </h2>
                  <p className="mt-2 mb-6 text-base text-ink-soft leading-relaxed">
                    {course.tagline}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-hairline pt-4">
                    <span className="text-lg font-semibold text-ink">
                      {formatPrice(course.priceInr)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-sm font-medium text-pine-700 group-hover:underline underline-offset-4"
                    >
                      View course
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-12 text-base text-ink-soft">
            Not sure where to begin?{" "}
            <Link
              href="/#assessment"
              className="font-medium text-pine-700 underline underline-offset-4 hover:text-pine-900"
            >
              Take the pre-assessment
            </Link>{" "}
            and we will help you choose.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
