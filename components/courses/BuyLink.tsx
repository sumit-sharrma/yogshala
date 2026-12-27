"use client";

import type { ComponentProps } from "react";
import { trackEvent } from "@/components/Analytics";
import { getBuyUrl, type Course } from "@/data/courses";

type Props = Omit<ComponentProps<"a">, "href" | "target" | "rel" | "onClick"> & {
  course: Course;
  /** Where on the page the button sits, reported with the click. */
  placement: "hero" | "sticky_bar" | "closing";
};

export default function BuyLink({ course, placement, ...props }: Props) {
  return (
    <a
      {...props}
      href={getBuyUrl(course)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("course_buy_clicked", {
          course: course.slug,
          course_title: course.title,
          price_inr: course.priceInr,
          placement,
        })
      }
    />
  );
}
