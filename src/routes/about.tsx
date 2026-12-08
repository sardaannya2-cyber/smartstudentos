import { createFileRoute, Link } from "@tanstack/react-router";
import { OpenAppButton, SiteLayout } from "@/components/site/SiteLayout";
import { breadcrumb, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "/about",
      "About StudentOS — A Free, Private Student Productivity Website",
      "Why StudentOS exists, who it is for and how your study data stays private on your own device.",
      [breadcrumb([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])],
    ),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-5 pt-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:underline">Home</Link> / About
        </nav>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">About StudentOS</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          StudentOS helps students organise school, college and university life without juggling several apps.
        </p>

        <h2 className="mt-12 text-2xl font-extrabold">Who it is for</h2>
        <p className="mt-3 text-muted-foreground">
          School students, college students and university students who want one place for homework, classes, attendance, exams and study time.
        </p>

        <h2 className="mt-12 text-2xl font-extrabold">How your data is handled</h2>
        <h3 className="mt-6 text-lg font-bold">Saved on your device</h3>
        <p className="mt-2 text-muted-foreground">
          Everything you enter is stored in your browser's local storage on that device. There are no accounts, and your data does not sync to other devices.
        </p>
        <h3 className="mt-6 text-lg font-bold">Hidden from search engines</h3>
        <p className="mt-2 text-muted-foreground">
          The workspace is marked so search engines do not index it. Only public information pages like this one appear in search results.
        </p>
        <h3 className="mt-6 text-lg font-bold">Back up or clear any time</h3>
        <p className="mt-2 text-muted-foreground">
          From Settings you can download a backup file or delete all StudentOS data from your browser. Avoid storing sensitive personal documents.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <OpenAppButton />
          <Link to="/features" className="text-sm font-bold text-primary hover:underline">Browse features →</Link>
        </div>
      </article>
    </SiteLayout>
  );
}
