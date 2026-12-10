import { createFileRoute, Link } from "@tanstack/react-router";
import { OpenAppButton, SiteLayout } from "@/components/site/SiteLayout";
import { breadcrumb, pageHead, SITE_NAME, SITE_URL, OG_IMAGE } from "@/lib/seo";

const description =
  "StudentOS is a free online student planner and productivity platform. Track homework, manage your timetable, calculate attendance, plan exams and track study time.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead("/", "StudentOS | Student Productivity Platform", description, [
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
        "@type": "WebApplication",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any (web browser)",
        image: OG_IMAGE,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        audience: { "@type": "EducationalAudience", educationalRole: "student" },
      },
      { "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
      breadcrumb([{ name: "Home", path: "/" }]),
    ]),
  component: Home,
});

const tools = [
  { title: "Homework tracker", text: "Add tasks, tick them off and see your daily progress at a glance." },
  { title: "Student timetable maker", text: "Plan your study sessions by time so every day has a clear shape." },
  { title: "Attendance calculator", text: "Mark present or absent per subject and see your attendance percentage instantly." },
  { title: "Exam preparation planner", text: "Add exam dates and get a live countdown of the days left to prepare." },
  { title: "Study time tracker", text: "Run 25, 45 or 60 minute focus sessions and track total study minutes." },
  { title: "Quick notes", text: "Save short notes and reminders right next to your plans." },
];

function Home() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-16 sm:pt-24">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">For school, college and university students</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          StudentOS — Everything You Need as a Student.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          StudentOS is a free student productivity website that brings your planner, timetable, homework, attendance, exams and study time together in one simple workspace.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <OpenAppButton />
          <Link to="/features" className="inline-flex items-center rounded-xl border border-border bg-card px-5 py-3 text-sm font-bold">
            See all features
          </Link>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">No sign-up needed. Your data stays in your own browser.</p>
      </section>

      <section aria-labelledby="tools-heading" className="mx-auto max-w-6xl px-5 py-12">
        <h2 id="tools-heading" className="text-2xl font-extrabold sm:text-3xl">One online student planner, six tools</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <article key={t.title} className="rounded-2xl border border-border bg-card p-6 shadow-xs">
              <h3 className="text-lg font-bold">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm">
          <Link to="/features" className="font-bold text-primary underline-offset-4 hover:underline">
            Learn how each StudentOS feature works →
          </Link>
          {" · "}
          <Link to="/free-student-planner" className="font-bold text-primary underline-offset-4 hover:underline">
            Use the free student planner →
          </Link>
          {" · "}
          <Link to="/tools" className="font-bold text-primary underline-offset-4 hover:underline">
            Try the free tools without opening the app →
          </Link>
        </p>
      </section>

      <section aria-labelledby="privacy-heading" className="mx-auto max-w-6xl px-5 py-12">
        <div className="rounded-3xl bg-secondary p-8 sm:p-12">
          <h2 id="privacy-heading" className="text-2xl font-extrabold text-secondary-foreground sm:text-3xl">Private by design</h2>
          <p className="mt-3 max-w-2xl text-secondary-foreground">
            Your tasks, notes, attendance and profile are saved only on your device. Nothing is sent to a server, and nothing is shown to search engines.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <OpenAppButton>Start planning</OpenAppButton>
            <Link to="/about" className="inline-flex items-center rounded-xl bg-card px-5 py-3 text-sm font-bold">
              About StudentOS
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
