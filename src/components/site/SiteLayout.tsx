
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { TOOLS } from "@/lib/tools";

function Logo() {
  return (
    <Link
      to="/"
      className="shrink-0 flex items-center gap-3"
      aria-label="StudentOS home"
    >
      <img
        src="/synapse-logo.png"
        alt="StudentOS Synapse Logo"
        width={48}
        height={48}
        className="h-10 w-10 rounded-xl object-contain"
      />
      <span className="text-xl font-extrabold tracking-tight">
        StudentOS
      </span>
    </Link>
  );
}

export function OpenAppButton({
  children = "Open StudentOS free",
}: {
  children?: ReactNode;
}) {
  return (
    <Link
      to="/app"
      reloadDocument
      className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
    >
      {children}
    </Link>
  );
}

const nav =
  "text-sm font-semibold text-muted-foreground hover:text-foreground";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Logo />

          <nav aria-label="Main" className="flex items-center gap-4 sm:gap-6">
            <Link to="/tools" className={nav}>
              Tools
            </Link>
            <Link to="/features" className={nav}>
              Features
            </Link>
            <Link to="/about" className={nav}>
              About
            </Link>
            <Link
              to="/app"
              reloadDocument
              className="hidden rounded-lg bg-primary px-3 py-2 text-sm font-bold text-primary-foreground sm:inline-block"
            >
              Open app
            </Link>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mt-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <div className="mb-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xl font-extrabold">
                  Learn Together. Grow Together.
                </p>
                <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                  Connect with students, share knowledge, discuss ideas
                  and grow together with the StudentOS community.
                </p>
              </div>

              <a
                href="https://t.me/StudentOSGlobal"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#229ED9] px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                Join Telegram Community
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <p className="font-extrabold">StudentOS</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Everything You Need as a Student.
              </p>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap gap-5">
              <Link to="/" className={nav}>
                Home
              </Link>
              <Link to="/features" className={nav}>
                Features
              </Link>
              <Link to="/about" className={nav}>
                About
              </Link>
              <Link to="/app" reloadDocument className={nav}>
                Open app
              </Link>
            </nav>

            <nav
              aria-label="Student tools"
              className="flex flex-wrap gap-x-5 gap-y-2 sm:col-span-2"
            >
              {TOOLS.map((t) => (
                <Link key={t.to} to={t.to} className={nav}>
                  {t.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
