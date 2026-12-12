import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { OpenAppButton, SiteLayout } from "@/components/site/SiteLayout";
import { TOOLS, type ToolPath } from "@/lib/tools";

export const inputCls =
  "w-full min-w-0 rounded-xl border border-input bg-card px-3 py-2.5 text-base outline-hidden focus:ring-3 focus:ring-ring/40";
export const btnCls =
  "inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:opacity-90 disabled:opacity-50";
export const ghostCls = "inline-flex items-center justify-center rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-bold";

export function ToolPage(props: {
  path: ToolPath;
  title: string;
  intro: string;
  tool: ReactNode;
  steps: string[];
  about: { q: string; a: string }[];
  related: ToolPath[];
  heading?: string;
  extra?: ReactNode;
}) {
  const related = TOOLS.filter((t) => props.related.includes(t.to));
  return (
    <SiteLayout>
      <div className="mx-auto max-w-4xl px-5 pt-10 sm:pt-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:underline">Home</Link> / <Link to="/tools" className="hover:underline">Tools</Link> / {props.title}
        </nav>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">{props.heading ?? props.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{props.intro}</p>
        <section aria-label={props.title} className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-6">
          <h2 className="sr-only">Use the {props.title}</h2>
          {props.tool}
          <p className="mt-4 text-xs text-muted-foreground">Free, no sign-up. Your personal study data stays on this device.</p>
        </section>
        {props.extra}
        <section className="mt-12">
          <h2 className="text-2xl font-extrabold">How to use it</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
            {props.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-extrabold">Frequently asked questions</h2>
          {props.about.map((x) => (
            <div key={x.q} className="mt-5">
              <h3 className="text-lg font-bold">{x.q}</h3>
              <p className="mt-1 text-muted-foreground">{x.a}</p>
            </div>
          ))}
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-extrabold">Related student tools</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {related.map((t) => (
              <Link key={t.to} to={t.to} className="rounded-2xl border border-border bg-card p-4 hover:border-primary">
                <span className="font-bold">{t.name}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{t.blurb}</span>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <OpenAppButton>Open the full StudentOS workspace</OpenAppButton>
            <Link to="/tools" className="text-sm font-bold text-primary hover:underline">All tools →</Link>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
