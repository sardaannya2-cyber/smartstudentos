
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { btnCls, inputCls, ToolPage } from "@/components/tools/ToolPage";
import { useStored } from "@/components/tools/useStored";
import { daysUntil } from "@/lib/attendance";
import { toolHead } from "@/lib/seo";

const P = "/homework-tracker" as const;

const TITLE = "Free Online Homework Tracker for Students | StudentOS";

const DESC =
  "Organize school and college assignments with StudentOS, a free online homework tracker. Track subjects, due dates, overdue tasks and completed homework.";

export const Route = createFileRoute("/homework-tracker")({
  staticData: { sitemap: true },
  head: () =>
    toolHead(
      P,
      "Homework Tracker",
      TITLE,
      DESC
    ),
  component: Page,
});

type Hw = {
  id: number;
  title: string;
  subject: string;
  due: string;
  done: boolean;
};

function Tracker() {
  const [items, setItems] = useStored<Hw[]>(
    "studentos_tools_homework",
    []
  );

  const [f, setF] = useState({
    title: "",
    subject: "",
    due: "",
  });

  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const list = [...items].sort(
    (a, b) =>
      Number(a.done) - Number(b.done) ||
      a.due.localeCompare(b.due)
  );

  const label = (h: Hw) => {
    if (h.done) return "Done";
    if (!now) return "";

    const d = daysUntil(h.due, now);

    return d < 0
      ? `Overdue by ${-d} day${d === -1 ? "" : "s"}`
      : d === 0
        ? "Due today"
        : d === 1
          ? "Due tomorrow"
          : `Due in ${d} days`;
  };

  return (
    <div>
      <form
        className="grid gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto_auto]"
        onSubmit={(e) => {
          e.preventDefault();

          if (!f.title.trim() || !f.due) return;

          setItems([
            ...items,
            {
              id: Date.now(),
              title: f.title.trim(),
              subject: f.subject.trim(),
              due: f.due,
              done: false,
            },
          ]);

          setF({
            title: "",
            subject: "",
            due: "",
          });
        }}
      >
        <input
          aria-label="Homework"
          placeholder="Homework, e.g. Essay draft"
          className={inputCls}
          value={f.title}
          onChange={(e) =>
            setF({ ...f, title: e.target.value })
          }
        />

        <input
          aria-label="Subject"
          placeholder="Subject"
          className={inputCls}
          value={f.subject}
          onChange={(e) =>
            setF({ ...f, subject: e.target.value })
          }
        />

        <input
          aria-label="Due date"
          type="date"
          className={inputCls}
          value={f.due}
          onChange={(e) =>
            setF({ ...f, due: e.target.value })
          }
        />

        <button type="submit" className={btnCls}>
          Add Homework
        </button>
      </form>

      <ul className="mt-4 space-y-2">
        {list.map((h) => {
          const l = label(h);

          return (
            <li
              key={h.id}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-secondary/60 px-3 py-2"
            >
              <input
                type="checkbox"
                aria-label={`Done: ${h.title}`}
                checked={h.done}
                onChange={() =>
                  setItems(
                    items.map((x) =>
                      x.id === h.id
                        ? { ...x, done: !x.done }
                        : x
                    )
                  )
                }
              />

              <div className="min-w-0">
                <p
                  className={
                    "break-words font-semibold " +
                    (h.done
                      ? "line-through text-muted-foreground"
                      : "")
                  }
                >
                  {h.title}
                </p>

                <p
                  className={
                    "text-xs " +
                    (l.startsWith("Overdue")
                      ? "font-bold text-destructive"
                      : "text-muted-foreground")
                  }
                >
                  {[h.subject, l].filter(Boolean).join(" · ")}
                </p>
              </div>

              <button
                type="button"
                aria-label={`Delete ${h.title}`}
                className="text-muted-foreground"
                onClick={() =>
                  setItems(
                    items.filter((x) => x.id !== h.id)
                  )
                }
              >
                ✕
              </button>
            </li>
          );
        })}
      </ul>

      {!items.length && (
        <p className="mt-4 text-sm text-muted-foreground">
          No homework yet. Add your first assignment above.
        </p>
      )}
    </div>
  );
}

function Page() {
  return (
    <ToolPage
      path={P}
      title="Homework Tracker"
      heading="Free Online Homework Tracker for Students"
      intro="Stay organized with StudentOS, a free online homework tracker. Add assignments, organize subjects, set due dates, identify overdue work and mark completed homework. Manage your school or college assignments in one simple place."
      tool={<Tracker />}
      extra={<Landing />}
      steps={[
        "Enter your homework or assignment title.",
        "Add the subject and select its due date.",
        "Press Add Homework to save the assignment.",
        "Your tasks are automatically sorted by completion status and due date.",
        "Tick the checkbox when you complete an assignment.",
      ]}
      about={[
        {
          q: "Is this homework tracker free?",
          a: "Yes. StudentOS provides this online homework tracker free to use without requiring an account.",
        },
        {
          q: "Can I organize homework by subject?",
          a: "Yes. You can enter a subject for each homework assignment to keep your tasks organized.",
        },
        {
          q: "How do I know if homework is overdue?",
          a: "The tracker displays the number of days remaining and highlights overdue assignments.",
        },
        {
          q: "Can I use this homework tracker on mobile?",
          a: "Yes. StudentOS works in modern mobile and desktop browsers.",
        },
        {
          q: "Where is my homework data stored?",
          a: "Your homework entries are stored in your browser on your device. Clearing browser data can remove saved entries.",
        },
        {
          q: "Will my homework sync across devices?",
          a: "No. The current homework tracker stores data locally in your browser and does not provide cross-device synchronization.",
        },
      ]}
      related={[
        "/free-student-planner",
        "/exam-countdown",
        "/pomodoro-focus-timer",
      ]}
    />
  );
}

const features = [
  {
    to: "/free-student-planner",
    heading: "Free Student Planner",
    description:
      "Organize daily study tasks, set priorities and plan your academic routine.",
    link: "Open student planner",
  },
  {
    to: "/online-timetable-maker",
    heading: "Online Student Timetable Maker",
    description:
      "Create a weekly study timetable and organize your classes and study sessions.",
    link: "Create timetable",
  },
  {
    to: "/student-attendance-calculator",
    heading: "Student Attendance Calculator",
    description:
      "Calculate your attendance percentage and check your attendance target.",
    link: "Calculate attendance",
  },
  {
    to: "/exam-countdown",
    heading: "Exam Countdown Planner",
    description:
      "Keep upcoming examinations organized and track the days remaining.",
    link: "Plan examinations",
  },
  {
    to: "/pomodoro-focus-timer",
    heading: "Study Time Tracker",
    description:
      "Track focused study sessions and organize your study breaks.",
    link: "Track study time",
  },
] as const;

const audiences = [
  {
    heading: "School Students",
    description:
      "Keep track of homework, class assignments, projects and upcoming submission dates.",
  },
  {
    heading: "College Students",
    description:
      "Organize subject-wise assignments, practical work and college deadlines.",
  },
  {
    heading: "University Students",
    description:
      "Manage coursework, academic projects and multiple assignment deadlines.",
  },
  {
    heading: "Competitive Exam Aspirants",
    description:
      "Organize daily practice tasks, revision targets and study assignments.",
  },
];

const faqs = [
  {
    q: "What is an online homework tracker?",
    a: "An online homework tracker helps students organize assignments, subjects, due dates and completed tasks in one place.",
  },
  {
    q: "Is StudentOS homework tracker free?",
    a: "Yes. The StudentOS homework tracker is free to use without a paid subscription.",
  },
  {
    q: "Can I track homework by subject?",
    a: "Yes. You can enter a subject for each assignment to make your homework list easier to organize.",
  },
  {
    q: "Can I set homework deadlines?",
    a: "Yes. Each homework entry can have its own due date, helping you monitor upcoming and overdue assignments.",
  },
  {
    q: "Can I mark completed homework?",
    a: "Yes. Use the checkbox next to an assignment to mark it as completed.",
  },
  {
    q: "Does the homework tracker work on mobile?",
    a: "Yes. You can access StudentOS through a modern mobile browser.",
  },
  {
    q: "Do I need an account to use StudentOS?",
    a: "No account is required to use this homework tracker.",
  },
  {
    q: "Is my homework data synced across devices?",
    a: "No. The current version saves your homework entries in your local browser and does not sync them across devices.",
  },
];

function Landing() {
  return (
    <>
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Organize All Your Homework in One Place
        </h2>

        <p className="mt-3 text-muted-foreground">
          Managing multiple assignments can become difficult when
          deadlines, subjects and schoolwork are spread across
          different places. A homework tracker helps you keep
          everything organized in a single list.
        </p>

        <p className="mt-3 text-muted-foreground">
          With StudentOS, you can add homework, assign subjects,
          select due dates and monitor completed or overdue tasks.
          This makes it easier to review your workload and plan
          your academic schedule.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Benefits of Using a Homework Tracker
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-bold">Manage Assignment Deadlines</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Add due dates to your assignments and identify
              upcoming or overdue homework.
            </p>
          </article>

          <article className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-bold">Organize by Subject</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Record the subject of each assignment to make
              your homework list easier to understand.
            </p>
          </article>

          <article className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-bold">Track Completed Work</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Mark finished assignments and separate them
              from pending homework.
            </p>
          </article>

          <article className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-bold">Plan Your Study Routine</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Combine homework management with your study
              timetable and daily student planner.
            </p>
          </article>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Who Can Use This Homework Tracker?
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {audiences.map((item) => (
            <article key={item.heading}>
              <h3 className="text-lg font-bold">
                {item.heading}
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Explore More Free Student Tools
        </h2>

        <p className="mt-3 text-muted-foreground">
          StudentOS offers additional tools to help you
          organize your academic routine.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.to}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <h3 className="font-bold">
                {feature.heading}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>

              <Link
                to={feature.to}
                className="mt-3 inline-block text-sm font-bold text-primary hover:underline"
              >
                {feature.link} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Frequently Asked Questions
        </h2>

        {faqs.map((faq) => (
          <article key={faq.q} className="mt-5">
            <h3 className="text-lg font-bold">
              {faq.q}
            </h3>

            <p className="mt-1 text-muted-foreground">
              {faq.a}
            </p>
          </article>
        ))}
      </section>
    </>
  );
}
