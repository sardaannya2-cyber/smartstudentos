import { createFileRoute, Link } from "@tanstack/react-router";
import { OpenAppButton, SiteLayout } from "@/components/site/SiteLayout";
import { breadcrumb, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/features")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "/features",
      "Features — Homework Tracker, Timetable Maker & Attendance Calculator | StudentOS",
      "Explore StudentOS features: homework tracker, student timetable maker, attendance calculator, exam preparation planner and study time tracker.",
      [breadcrumb([{ name: "Home", path: "/" }, { name: "Features", path: "/features" }])],
    ),
  component: Features,
});

const features = [
  {
    id: "planner",
    title: "Online student planner",
    points: ["See today's priorities, timetable and progress on one dashboard.", "Jump to any section from the sidebar or the quick access buttons."],
  },
  {
    id: "homework",
    title: "Homework tracker",
    points: ["Add homework and to-dos in seconds.", "Tick tasks off and watch your completion percentage grow.", "Delete finished work to keep your list clean."],
  },
  {
    id: "timetable",
    title: "Student timetable maker",
    points: ["Add study sessions with a subject and a start time.", "Sessions are sorted by time automatically and colour-coded."],
  },
  {
    id: "attendance",
    title: "Student attendance calculator",
    points: ["Add each subject you attend.", "Mark every class present or absent.", "See your attendance percentage per subject and overall."],
  },
  {
    id: "exams",
    title: "Exam preparation planner",
    points: ["Add exam names and dates.", "Get a countdown of the days left, with exams within a week highlighted."],
  },
  {
    id: "study-time",
    title: "Study time tracker",
    points: ["Choose a 25, 45 or 60 minute focus session.", "Pause, resume or reset any time.", "Completed sessions add to your total study minutes."],
  },
];

function Features() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-5 pt-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:underline">Home</Link> / Features
        </nav>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">StudentOS features</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Every tool a student needs to stay organised, in one free workspace that runs in your browser.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {features.map((f) => (
            <li key={f.id}>
              <a href={`#${f.id}`} className="inline-block rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
                {f.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <div className="mx-auto max-w-4xl space-y-6 px-5 py-12">
        {features.map((f) => (
          <section key={f.id} id={f.id} aria-labelledby={`${f.id}-h`} className="scroll-mt-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 id={`${f.id}-h`} className="text-2xl font-extrabold">{f.title}</h2>
            <h3 className="mt-4 text-sm font-bold uppercase tracking-wider text-primary">What you can do</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
              {f.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </section>
        ))}
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <OpenAppButton>Try all features free</OpenAppButton>
          <Link to="/about" className="text-sm font-bold text-primary hover:underline">How your data is kept private →</Link>
        </div>
      </div>
    </SiteLayout>
  );
}
