import { createFileRoute, Link } from "@tanstack/react-router";
import { OpenAppButton } from "@/components/site/SiteLayout";
import { useEffect, useState } from "react";
import { btnCls, inputCls, ToolPage } from "@/components/tools/ToolPage";
import { useStored } from "@/components/tools/useStored";
import { SITE_URL, toolHead } from "@/lib/seo";

const P = "/free-student-planner" as const;
const TITLE = "Free Student Planner – Homework, Timetable & More | StudentOS";
const DESC = "Plan smarter with StudentOS, a free online student planner. Track homework, manage your timetable, calculate attendance, plan exams and track study time.";
export const Route = createFileRoute("/free-student-planner")({
  staticData: { sitemap: true },
  head: () => {
    const h = toolHead(P, "Free Student Planner", TITLE, DESC);
    h.scripts.push({ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: TITLE, url: `${SITE_URL}${P}`, description: DESC, isPartOf: { "@type": "WebSite", name: "StudentOS", url: `${SITE_URL}/` } }) });
    return h;
  },
  component: Page,
});

type Task = { id: number; title: string; day: string; priority: "High" | "Medium" | "Low"; done: boolean };
const todayISO = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

function Planner() {
  const [tasks, setTasks] = useStored<Task[]>("studentos_tools_planner", []);
  const [day, setDay] = useState("");
  useEffect(() => setDay(todayISO()), []);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("Medium");
  const shownDay = day;
  const order = { High: 0, Medium: 1, Low: 2 };
  const list = tasks.filter((t) => t.day === shownDay).sort((a, b) => Number(a.done) - Number(b.done) || order[a.priority] - order[b.priority]);
  const done = list.filter((t) => t.done).length;
  return (
    <div>
      <label className="block text-sm font-bold">Day
        <input type="date" className={inputCls + " mt-1"} value={shownDay} onChange={(e) => setDay(e.target.value)} />
      </label>
      <form className="mt-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]" onSubmit={(e) => {
        e.preventDefault();
        const t = title.trim(); if (!t || !shownDay) return;
        setTasks([...tasks, { id: Date.now(), title: t, day: shownDay, priority, done: false }]); setTitle("");
      }}>
        <input aria-label="Task" placeholder="e.g. Revise chapter 4" className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} />
        <select aria-label="Priority" className={inputCls} value={priority} onChange={(e) => setPriority(e.target.value as Task["priority"])}>
          <option>High</option><option>Medium</option><option>Low</option>
        </select>
        <button className={btnCls}>Add task</button>
      </form>
      <p className="mt-4 text-sm font-semibold">{list.length ? `${done} of ${list.length} done` : "No tasks for this day yet."}</p>
      <ul className="mt-2 space-y-2">
        {list.map((t) => (
          <li key={t.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 rounded-xl bg-secondary/60 px-3 py-2">
            <input type="checkbox" aria-label={`Done: ${t.title}`} checked={t.done} onChange={() => setTasks(tasks.map((x) => x.id === t.id ? { ...x, done: !x.done } : x))} />
            <span className={"min-w-0 break-words " + (t.done ? "line-through text-muted-foreground" : "")}>{t.title}</span>
            <span className="text-xs font-bold text-primary">{t.priority}</span>
            <button aria-label={`Delete ${t.title}`} className="text-muted-foreground" onClick={() => setTasks(tasks.filter((x) => x.id !== t.id))}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Page() {
  return <ToolPage path={P} title="Free Student Planner" heading="Free Student Planner for Smarter Studying"
    intro="Organize your academic life with StudentOS, a free online student planner that helps you manage daily study tasks in one place. Try the planner below, then explore the homework, timetable, attendance, exam and study time tools. Get organized. Stay consistent. Study smarter."
    extra={<Landing />}
    tool={<Planner />}
    steps={["Pick a day (today is selected by default).", "Type a task, choose High, Medium or Low priority and press Add task.", "Tick the box when a task is finished; finished tasks move to the bottom.", "Switch days to plan ahead for the rest of the week."]}
    about={[{ q: "Why plan by priority?", a: "Doing High-priority work first means the tasks that matter most get done even on a busy day." },
      { q: "Where are my tasks saved?", a: "In this browser on this device. Clearing your browser data removes them." }]}
    related={["/homework-tracker", "/online-timetable-maker", "/pomodoro-focus-timer"]} />;
}

const features = [
  { to: "/homework-tracker", h: "Stay on Top of Your Homework", t: "Add assignments with a subject and due date, see what is overdue and tick work off when it is done.", a: "Open the homework tracker" },
  { to: "/online-timetable-maker", h: "Create Your Student Timetable", t: "Build a weekly class and study timetable by day and time, then print it for your desk or wall.", a: "Make your timetable" },
  { to: "/student-attendance-calculator", h: "Calculate Your Attendance Easily", t: "Enter classes attended and held to see your attendance percentage, how many classes you need, or how many you can miss.", a: "Calculate attendance" },
  { to: "/exam-countdown", h: "Organize Your Exam Schedule", t: "Add your exam dates and see a live countdown of days left, with exams in the next week highlighted.", a: "Plan your exams" },
  { to: "/pomodoro-focus-timer", h: "Track Your Study Time", t: "Study in 25-minute focus blocks with short and long breaks, and count the focus sessions you complete.", a: "Start a focus session" },
] as const;

const audiences = [
  { h: "School students", t: "Keep homework and class timetables in order and count down to term exams." },
  { h: "College students", t: "Check your attendance percentage against your college's minimum and plan assignments by due date." },
  { h: "Competitive exam aspirants", t: "Plan daily study targets, track focused study sessions and keep your exam date in view." },
  { h: "Entrance examination students", t: "Balance school work with entrance preparation using a weekly timetable and an exam countdown." },
];

const faqs = [
  { q: "What is StudentOS?", a: "StudentOS is an online student productivity platform with tools to manage homework, timetables, attendance, exams and study time." },
  { q: "Is StudentOS a free student planner?", a: "Yes. The planner and every tool are free to use with no sign-up. Your entries are saved only in your own browser." },
  { q: "Can I create my study timetable online?", a: "Yes. The StudentOS timetable maker lets you build and print a weekly study timetable." },
  { q: "Can I calculate my attendance percentage?", a: "Yes. The StudentOS attendance calculator shows your percentage and how many classes you need to reach your target." },
  { q: "Does StudentOS have a homework tracker?", a: "Yes. You can add assignments with subjects and due dates and mark them done." },
  { q: "Who should use StudentOS?", a: "School students, college students and competitive or entrance exam aspirants can use StudentOS to organize their studies." },
];

function Landing() {
  return (
    <>
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">Everything in one free student planner</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {features.map((f) => (
            <article key={f.to} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="text-lg font-bold">{f.h}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.t}</p>
              <Link to={f.to} className="mt-3 inline-block text-sm font-bold text-primary hover:underline">{f.a} →</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">Why Choose StudentOS?</h2>
        <p className="mt-2 text-muted-foreground">StudentOS brings essential student productivity tools together in one convenient platform.</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Easy-to-use planning tools that work on your phone.</li>
          <li>Homework and assignment organization.</li>
          <li>Weekly timetable management.</li>
          <li>Attendance percentage calculation.</li>
          <li>Exam schedule planning.</li>
          <li>Study time tracking with focus sessions.</li>
        </ul>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">Who Can Use StudentOS?</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {audiences.map((x) => (
            <div key={x.h}><h3 className="text-lg font-bold">{x.h}</h3><p className="mt-1 text-sm text-muted-foreground">{x.t}</p></div>
          ))}
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">Frequently asked questions</h2>
        {faqs.map((f) => (
          <div key={f.q} className="mt-5"><h3 className="text-lg font-bold">{f.q}</h3><p className="mt-1 text-muted-foreground">{f.a}</p></div>
        ))}
      </section>
      <section className="mt-12 rounded-3xl bg-secondary p-6 sm:p-10">
        <h2 className="text-2xl font-extrabold text-secondary-foreground">Start Organizing Your Studies Today</h2>
        <p className="mt-2 text-secondary-foreground">Make your academic routine easier to manage with StudentOS.</p>
        <div className="mt-5"><OpenAppButton>Explore StudentOS</OpenAppButton></div>
      </section>
    </>
  );
}
