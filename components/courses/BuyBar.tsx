"use client";

import { useEffect, useState } from "react";
import BuyLink from "@/components/courses/BuyLink";
import { formatPrice, type Course } from "@/data/courses";

/** Sticky purchase bar, shown only while no `[data-buy]` element is on screen. */
export default function BuyBar({ course }: { course: Course }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setVisible(onScreen.size === 0);
    });
    document.querySelectorAll("[data-buy]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 bg-surface border-t border-hairline shadow-soft-lg pb-[env(safe-area-inset-bottom)] transition-transform duration-300 motion-reduce:transition-none ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <p className="min-w-0">
          <span className="block truncate text-sm text-ink-soft">{course.title}</span>
          <span className="block text-lg font-semibold leading-tight text-ink">
            {formatPrice(course.priceInr)}
          </span>
        </p>
        <BuyLink
          course={course}
          placement="sticky_bar"
          className="shrink-0 px-5 sm:px-8 py-3 bg-pine-900 text-white font-medium rounded-lg hover:bg-pine-700 transition-colors"
        >
          Buy on WhatsApp
        </BuyLink>
      </div>
    </div>
  );
}
