import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { breadcrumb, pageHead } from "@/lib/seo";
import { TOOLS } from "@/lib/tools";

export const Route = createFileRoute("/tools")({
  staticData: { sitemap: true },
  head: () => pageHead("/tools", "Free Student Tools — Planner, Timetable, Attendance & More | StudentOS",
    "Free online tools for students: planner, timetable maker, attendance calculator, homework tracker, exam countdown and Pomodoro timer.",
    [breadcrumb([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }])]),
  component: Tools,
});

function Tools() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-5 pt-16">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Free student tools</h1>
        <p className="mt-4 text-lg text-muted-foreground">Quick, free tools that work right in your browser. No sign-up needed.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t) => (
            <Link key={t.to} to={t.to} className="rounded-2xl border border-border bg-card p-6 shadow-xs hover:border-primary">
              <h2 className="text-lg font-bold">{t.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t.blurb}</p>
            </Link>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}
