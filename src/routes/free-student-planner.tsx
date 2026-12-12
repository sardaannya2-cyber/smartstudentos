
import { createFileRoute, Link } from "@tanstack/react-router";
import { OpenAppButton } from "@/components/site/SiteLayout";
import { useEffect, useState } from "react";
import { btnCls, inputCls, ToolPage } from "@/components/tools/ToolPage";
import { useStored } from "@/components/tools/useStored";
import { SITE_URL, toolHead } from "@/lib/seo";

const P = "/free-student-planner" as const;

const TITLE = "Free Student Planner Online | StudentOS";

const DESC =
  "Use StudentOS, a free online student planner to organize homework, create study timetables, calculate attendance, plan exams and track study time. No sign-up required.";

export const Route = createFileRoute("/free-student-planner")({
  staticData: { sitemap: true },

  head: () => {
    const h = toolHead(P, "Free Student Planner", TITLE, DESC);

    h.scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: TITLE,
        url: `${SITE_URL}${P}`,
        description: DESC,
        isPartOf: {
          "@type": "WebSite",
          name: "StudentOS",
          url: `${SITE_URL}/`,
        },
      }),
    });

    return h;
  },

  component: Page,
});

type Task = {
  id: number;
  title: string;
  day: string;
  priority: "High" | "Medium" | "Low";
  done: boolean;
};

const todayISO = () => {
  const now = new Date();

  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

function Planner() {
  const [tasks, setTasks] = useStored<Task[]>(
    "studentos_tools_planner",
    []
  );

  const [day, setDay] = useState("");

  useEffect(() => {
    setDay(todayISO());
  }, []);

  const [title, setTitle] = useState("");
  const [priority, setPriority] =
    useState<Task["priority"]>("Medium");

  const shownDay = day;

  const order = {
    High: 0,
    Medium: 1,
    Low: 2,
  };

  const list = tasks
    .filter((t) => t.day === shownDay)
    .sort(
      (a, b) =>
        Number(a.done) - Number(b.done) ||
        order[a.priority] - order[b.priority]
    );

  const done = list.filter((t) => t.done).length;

  return (
    <div>
      <label className="block text-sm font-bold">
        Day

        <input
          type="date"
          className={inputCls + " mt-1"}
          value={shownDay}
          onChange={(e) => setDay(e.target.value)}
        />
      </label>

      <form
        className="mt-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]"
        onSubmit={(e) => {
          e.preventDefault();

          const t = title.trim();

          if (!t || !shownDay) return;

          setTasks([
            ...tasks,
            {
              id: Date.now(),
              title: t,
              day: shownDay,
              priority,
              done: false,
            },
          ]);

          setTitle("");
        }}
      >
        <input
          aria-label="Task"
          placeholder="e.g. Revise chapter 4"
          className={inputCls}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          aria-label="Priority"
          className={inputCls}
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as Task["priority"])
          }
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button type="submit" className={btnCls}>
          Add task
        </button>
      </form>

      <p className="mt-4 text-sm font-semibold">
        {list.length
          ? `${done} of ${list.length} done`
          : "No tasks for this day yet."}
      </p>

      <ul className="mt-2 space-y-2">
        {list.map((t) => (
          <li
            key={t.id}
            className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 rounded-xl bg-secondary/60 px-3 py-2"
          >
            <input
              type="checkbox"
              aria-label={`Done: ${t.title}`}
              checked={t.done}
              onChange={() =>
                setTasks(
                  tasks.map((x) =>
                    x.id === t.id
                      ? { ...x, done: !x.done }
                      : x
                  )
                )
              }
            />

            <span
              className={
                "min-w-0 break-words " +
                (t.done
                  ? "line-through text-muted-foreground"
                  : "")
              }
            >
              {t.title}
            </span>

            <span className="text-xs font-bold text-primary">
              {t.priority}
            </span>

            <button
              type="button"
              aria-label={`Delete ${t.title}`}
              className="text-muted-foreground"
              onClick={() =>
                setTasks(tasks.filter((x) => x.id !== t.id))
              }
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Page() {
  return (
    <ToolPage
      path={P}
      title="Free Student Planner"
      heading="Free Online Student Planner for Students"
      intro="Organize your academic life with StudentOS, a free online student planner. Manage daily study tasks, organize homework, create weekly timetables, calculate attendance, plan exams and track study time in one simple workspace. No sign-up required."
      extra={<Landing />}
      tool={<Planner />}
      steps={[
        "Pick a day. Today is selected by default.",
        "Type a task, choose High, Medium or Low priority and press Add task.",
        "Tick the checkbox when a task is finished. Completed tasks move to the bottom.",
        "Switch dates to organize your upcoming study tasks.",
      ]}
      about={[
        {
          q: "Why plan by priority?",
          a: "Doing High-priority work first helps you focus on the tasks that matter most.",
        },
        {
          q: "Where are my tasks saved?",
          a: "Your tasks are saved in this browser on this device. Clearing browser data may remove them.",
        },
      ]}
      related={[
        "/homework-tracker",
        "/online-timetable-maker",
        "/pomodoro-focus-timer",
      ]}
    />
  );
}

const features = [
  {
    to: "/homework-tracker",
    h: "Homework and Assignment Tracker",
    t: "Add assignments with subjects and due dates, see overdue work and mark completed tasks.",
    a: "Open the homework tracker",
  },
  {
    to: "/online-timetable-maker",
    h: "Online Student Timetable Maker",
    t: "Build a weekly class and study timetable by day and time, then print it for your desk.",
    a: "Create your timetable",
  },
  {
    to: "/student-attendance-calculator",
    h: "Student Attendance Calculator",
    t: "Calculate your attendance percentage and find out how many classes you need to reach your target.",
    a: "Calculate attendance",
  },
  {
    to: "/exam-countdown",
    h: "Exam Preparation Planner",
    t: "Add your exam dates and track the days remaining so you can organize your preparation.",
    a: "Plan your exams",
  },
  {
    to: "/pomodoro-focus-timer",
    h: "Study Time Tracker",
    t: "Use focused study sessions with breaks and track the focus sessions you complete.",
    a: "Start a focus session",
  },
] as const;

const audiences = [
  {
    h: "School Students",
    t: "Organize homework, manage class timetables and keep track of upcoming school exams.",
  },
  {
    h: "College Students",
    t: "Monitor attendance, organize assignments and manage your weekly academic schedule.",
  },
  {
    h: "Competitive Exam Aspirants",
    t: "Plan daily study targets, organize preparation tasks and track focused study sessions.",
  },
  {
    h: "Entrance Examination Students",
    t: "Balance school or college work with entrance exam preparation using a study timetable.",
  },
];

const faqs = [
  {
    q: "What is a free student planner?",
    a: "A student planner is a tool that helps students organize daily tasks, homework, study schedules, exams and academic activities. StudentOS brings these planning tools together online.",
  },
  {
    q: "Is StudentOS free to use?",
    a: "Yes. StudentOS provides its student planning tools free to use without requiring a subscription.",
  },
  {
    q: "Can I use StudentOS without signing up?",
    a: "Yes. You can use the planner without creating an account. Your planner entries are stored in your browser on your device.",
  },
  {
    q: "Can I create a study timetable online?",
    a: "Yes. StudentOS has an online timetable maker that lets you create and print a weekly study timetable.",
  },
  {
    q: "How can I organize daily homework?",
    a: "You can use the StudentOS homework tracker to add assignments, organize due dates and mark completed work.",
  },
  {
    q: "Can I calculate my attendance percentage?",
    a: "Yes. The StudentOS attendance calculator helps you calculate your attendance percentage and understand your attendance target.",
  },
  {
    q: "Can I use StudentOS on my mobile phone?",
    a: "Yes. StudentOS is an online platform designed to work in modern mobile and desktop browsers.",
  },
  {
    q: "Where is my planner data stored?",
    a: "Your planner entries are stored locally in your browser on your device. Clearing browser data can remove saved entries.",
  },
];

function Landing() {
  return (
    <>
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Everything You Need in One Free Student Planner
        </h2>

        <p className="mt-3 text-muted-foreground">
          Manage your academic routine with simple online student
          productivity tools. Keep your homework, timetable,
          attendance, exams and study sessions organized in one place.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {features.map((f) => (
            <article
              key={f.to}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <h3 className="text-lg font-bold">{f.h}</h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {f.t}
              </p>

              <Link
                to={f.to}
                className="mt-3 inline-block text-sm font-bold text-primary hover:underline"
              >
                {f.a} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Plan Your Daily Study Schedule
        </h2>

        <p className="mt-3 text-muted-foreground">
          A clear daily study plan can help you organize your
          responsibilities and make better use of your available
          study time. Start by listing important tasks, setting
          priorities and deciding when you want to complete them.
        </p>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Write down your important study tasks.</li>
          <li>Prioritize assignments and upcoming deadlines.</li>
          <li>Organize your weekly study timetable.</li>
          <li>Keep track of your upcoming examinations.</li>
          <li>Review your completed tasks regularly.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Why Choose StudentOS?
        </h2>

        <p className="mt-3 text-muted-foreground">
          StudentOS brings essential student productivity tools
          together in one convenient online platform.
        </p>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Free online student planning tools.</li>
          <li>Homework and assignment organization.</li>
          <li>Weekly timetable management.</li>
          <li>Attendance percentage calculation.</li>
          <li>Exam schedule planning.</li>
          <li>Study time tracking with focus sessions.</li>
          <li>No account required to use the planner.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Who Can Use StudentOS?
        </h2>

        <p className="mt-3 text-muted-foreground">
          StudentOS is designed for students who want to organize
          their academic activities and manage their study routines.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {audiences.map((x) => (
            <div key={x.h}>
              <h3 className="text-lg font-bold">{x.h}</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {x.t}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Frequently Asked Questions
        </h2>

        {faqs.map((f) => (
          <div key={f.q} className="mt-5">
            <h3 className="text-lg font-bold">{f.q}</h3>

            <p className="mt-1 text-muted-foreground">
              {f.a}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-12 rounded-3xl bg-secondary p-6 sm:p-10">
        <h2 className="text-2xl font-extrabold text-secondary-foreground">
          Start Organizing Your Studies Today
        </h2>

        <p className="mt-2 text-secondary-foreground">
          Make your academic routine easier to manage with StudentOS.
        </p>

        <div className="mt-5">
          <OpenAppButton>Explore StudentOS</OpenAppButton>
        </div>
      </section>
    </>
  );
}
