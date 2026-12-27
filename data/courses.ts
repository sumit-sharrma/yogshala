// Course catalogue. Everything here is shipped to the browser, so never add
// links or IDs for the paid videos to this file.

export type Lesson = { title: string; duration: string };

export type CourseModule = { title: string; note?: string; lessons: Lesson[] };

export type Course = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  /** One-time price in rupees. */
  priceInr: number;
  format: string;
  pose: "handstand" | "boat" | "bird-dog";
  highlights: { title: string; text: string }[];
  modules: CourseModule[];
  /** Slug of a course that works well alongside this one. */
  pairsWith?: { slug: string; reason: string };
  healthNote: string;
};

const WHATSAPP_NUMBER = "919818765004";

const GENERAL_HEALTH_NOTE =
  "Work within a comfortable range and stop if anything hurts. If you are injured, pregnant, or have a medical condition, check with your doctor before starting.";

// TODO: prices are placeholders. Set the real ones before publishing.
export const courses: Course[] = [
  {
    slug: "lower-back-pain-sciatica",
    title: "Lower Back Pain & Sciatica",
    tagline: "A four-week plan to strengthen your lower back.",
    description:
      "Ten follow-along sessions, split into two stages. Learn five sessions, repeat them with more repetitions the following week, then move on to the next five.",
    priceInr: 1499,
    format: "4-week plan",
    pose: "bird-dog",
    highlights: [
      {
        title: "Always know what is next",
        text: "Five sessions, then five more. Each week tells you whether to repeat or move on.",
      },
      {
        title: "Build up gradually",
        text: "Learn the movements first, then add repetitions once they feel familiar.",
      },
      {
        title: "Fits before breakfast",
        text: "Every session runs between 14 and 20 minutes, start to finish.",
      },
    ],
    modules: [
      {
        title: "Start here",
        lessons: [{ title: "Introduction", duration: "1:16" }],
      },
      {
        title: "Weeks 1–2",
        note: "Do these five sessions in week 1, then increase the repetitions in week 2.",
        lessons: [
          { title: "Session 1", duration: "17:36" },
          { title: "Session 2", duration: "16:47" },
          { title: "Session 3", duration: "14:38" },
          { title: "Session 4", duration: "16:16" },
          { title: "Session 5", duration: "14:03" },
        ],
      },
      {
        title: "Weeks 3–4",
        note: "Move on to these five in week 3, then increase the repetitions in week 4.",
        lessons: [
          { title: "Session 6", duration: "15:58" },
          { title: "Session 7", duration: "18:31" },
          { title: "Session 8", duration: "19:29" },
          { title: "Session 9", duration: "17:32" },
          { title: "Session 10", duration: "17:00" },
        ],
      },
    ],
    pairsWith: {
      slug: "core-workout",
      reason: "Follow this plan with the core program to keep building strength.",
    },
    healthNote:
      "This course is general movement guidance, not medical treatment. Speak to a doctor before starting, and seek care promptly if you have severe or worsening pain, numbness, leg weakness, or any change in bladder or bowel control.",
  },
  {
    slug: "core-workout",
    title: "Core Workout Program",
    tagline: "Ten short core sessions, each under seven minutes.",
    description:
      "Two sets of five short workouts. Settle into the first set, then progress to the second when you are ready.",
    priceInr: 999,
    format: "2-part program",
    pose: "boat",
    highlights: [
      {
        title: "Short enough to do today",
        text: "No workout is longer than seven minutes, so there is always time for one.",
      },
      {
        title: "Five, then five more",
        text: "Get steady with the first set before you take on the second.",
      },
      {
        title: "Easy to pair",
        text: "Add a workout after your yoga practice, or follow on from the lower back plan.",
      },
    ],
    modules: [
      {
        title: "Part 1",
        note: "Your first two weeks.",
        lessons: [
          { title: "Core workout 1", duration: "6:17" },
          { title: "Core workout 2", duration: "6:26" },
          { title: "Core workout 3", duration: "5:23" },
          { title: "Core workout 4", duration: "5:38" },
          { title: "Core workout 5", duration: "5:27" },
        ],
      },
      {
        title: "Part 2",
        note: "Move on once part 1 feels steady.",
        lessons: [
          { title: "Core workout 6", duration: "5:27" },
          { title: "Core workout 7", duration: "5:28" },
          { title: "Core workout 8", duration: "5:13" },
          { title: "Core workout 9", duration: "5:13" },
          { title: "Core workout 10", duration: "5:15" },
        ],
      },
    ],
    pairsWith: {
      slug: "lower-back-pain-sciatica",
      reason: "Working on your lower back too? Start with the four-week back plan.",
    },
    healthNote: GENERAL_HEALTH_NOTE,
  },
  {
    slug: "handstand-level-1",
    title: "Handstand Level 1",
    tagline: "Learn the pieces of a handstand, one short lesson at a time.",
    description:
      "Sixteen focused lessons on mobility, strength, and alignment, including how to fall. Each one covers a single drill or detail you can take straight to the mat.",
    priceInr: 999,
    format: "Lessons by topic",
    pose: "handstand",
    highlights: [
      {
        title: "Know your starting point",
        text: "Check your shoulders and legs first, so you can see what needs work.",
      },
      {
        title: "Learn how to fall",
        text: "A whole lesson on coming down, so going up feels less scary.",
      },
      {
        title: "Use the wall",
        text: "Practise the tuck and the incline headstand with support behind you.",
      },
    ],
    modules: [
      {
        title: "Mobility and preparation",
        lessons: [
          { title: "Wrist strengthening", duration: "2:59" },
          { title: "Checking and improving shoulder flexibility", duration: "3:22" },
          { title: "Active and passive shoulder flexibility", duration: "3:01" },
          { title: "Checking leg flexibility", duration: "2:32" },
          { title: "Pancake push", duration: "3:35" },
        ],
      },
      {
        title: "Strength",
        lessons: [
          { title: "Core and back strengthening", duration: "3:01" },
          { title: "Tuck handstand lying on your back", duration: "3:28" },
          { title: "High plank to inverted L-sit", duration: "2:31" },
          { title: "Leg lifts for press", duration: "1:50" },
          { title: "Three-block exercise", duration: "3:42" },
        ],
      },
      {
        title: "Going upside down",
        lessons: [
          { title: "Weight distribution in your hands", duration: "3:57" },
          { title: "Incline headstand on the wall", duration: "2:21" },
          { title: "Tuck handstand on the wall", duration: "2:28" },
          { title: "Falling in a handstand", duration: "2:19" },
          { title: "True handstand alignment", duration: "2:45" },
          { title: "Straddle press details", duration: "3:46" },
        ],
      },
    ],
    healthNote: GENERAL_HEALTH_NOTE,
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export function getLessons(course: Course) {
  return course.modules.flatMap((courseModule) => courseModule.lessons);
}

export function toSeconds(duration: string) {
  return duration.split(":").reduce((total, part) => total * 60 + Number(part), 0);
}

export function formatTotalDuration(course: Course) {
  const seconds = getLessons(course).reduce((sum, l) => sum + toSeconds(l.duration), 0);
  const minutes = Math.round(seconds / 60);
  const hours = Math.floor(minutes / 60);
  return hours ? `${hours} hr ${minutes % 60} min` : `${minutes} min`;
}

export function formatPrice(priceInr: number) {
  return `₹${priceInr.toLocaleString("en-IN")}`;
}

export function getBuyUrl(course: Course) {
  const message = `Hi, I would like to buy the "${course.title}" course (${formatPrice(course.priceInr)}).`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
