
import { createFileRoute, Link } from "@tanstack/react-router";
import { OpenAppButton, SiteLayout } from "@/components/site/SiteLayout";
import { breadcrumb, pageHead, SITE_NAME, SITE_URL, OG_IMAGE } from "@/lib/seo";

const description =
  "Free student planner by StudentOS. Organize homework, create a study timetable, calculate attendance, plan exams and track study time online. Free with no sign-up.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead("/", "Free Student Planner Online | StudentOS", description, [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        alternateName: "Student OS",
        url: `${SITE_URL}/`,
        description,
      },
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any (web browser)",
        image: OG_IMAGE,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "student",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      breadcrumb([{ name: "Home", path: "/" }]),
    ]),
  component: Home,
});

const tools = [
  {
    title: "Homework Tracker",
    text: "Add homework tasks, mark them complete and monitor your daily progress.",
  },
  {
    title: "Student Timetable Maker",
    text: "Create a study timetable and organize your daily study sessions.",
  },
  {
    title: "Attendance Calculator",
    text: "Calculate your subject-wise attendance percentage instantly.",
  },
  {
    title: "Exam Planner",
    text: "Organize upcoming exams and track the days remaining for preparation.",
  },
  {
    title: "Study Time Tracker",
    text: "Track your study sessions and monitor your total study time.",
  },
  {
    title: "Free Student Planner",
    text: "Manage your daily study tasks and keep your academic schedule organized.",
  },
];

function Home() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-16 sm:pt-24">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">
          For school, college and university students
        </p>

        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          Free Student Planner for Homework, Timetables & Exams
        </h1>

        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          StudentOS is a free online student planner that helps you organize
          homework, create study timetables, calculate attendance, plan exams
          and track study time in one simple workspace.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <OpenAppButton />

          <Link
            to="/free-student-planner"
            className="inline-flex items-center rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
          >
            Try Free Student Planner
          </Link>

          <Link
            to="/features"
            className="inline-flex items-center rounded-xl border border-border bg-card px-5 py-3 text-sm font-bold"
          >
            See all features
          </Link>
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          Free to use. No sign-up needed. Your data stays in your own browser.
        </p>
      </section>

      <section
        aria-labelledby="tools-heading"
        className="mx-auto max-w-6xl px-5 py-12"
      >
        <h2
          id="tools-heading"
          className="text-2xl font-extrabold sm:text-3xl"
        >
          Everything You Need in One Free Student Planner
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <article
              key={t.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-xs"
            >
              <h3 className="text-lg font-bold">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm">
          <Link
            to="/features"
            className="font-bold text-primary underline-offset-4 hover:underline"
          >
            Learn how each StudentOS feature works →
          </Link>
          {" · "}
          <Link
            to="/free-student-planner"
            className="font-bold text-primary underline-offset-4 hover:underline"
          >
            Use the free student planner →
          </Link>
          {" · "}
          <Link
            to="/tools"
            className="font-bold text-primary underline-offset-4 hover:underline"
          >
            Explore free student tools →
          </Link>
        </p>
      </section>

      <section
        aria-labelledby="privacy-heading"
        className="mx-auto max-w-6xl px-5 py-12"
      >
        <div className="rounded-3xl bg-secondary p-8 sm:p-12">
          <h2
            id="privacy-heading"
            className="text-2xl font-extrabold text-secondary-foreground sm:text-3xl"
          >
            Private by Design
          </h2>

          <p className="mt-3 max-w-2xl text-secondary-foreground">
            Your personal study data stays on your device. Public StudentOS
            pages can be discovered and indexed by search engines.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <OpenAppButton>Start Planning</OpenAppButton>

            <Link
              to="/about"
              className="inline-flex items-center rounded-xl bg-card px-5 py-3 text-sm font-bold"
            >
              About StudentOS
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
