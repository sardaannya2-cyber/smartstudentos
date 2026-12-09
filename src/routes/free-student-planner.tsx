import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { btnCls, inputCls, ToolPage } from "@/components/tools/ToolPage";
import { useStored } from "@/components/tools/useStored";
import { toolHead } from "@/lib/seo";

const P = "/free-student-planner" as const;
export const Route = createFileRoute("/free-student-planner")({
  staticData: { sitemap: true },
  head: () => toolHead(P, "Free Student Planner", "Free Student Planner — Plan Your Study Day Online | StudentOS", "Free online student planner: add tasks for any day, set priorities and tick them off. No sign-up, works on your phone."),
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
  return <ToolPage path={P} title="Free Student Planner"
    intro="Plan what you need to do each day, put the most important work first, and tick things off as you go."
    tool={<Planner />}
    steps={["Pick a day (today is selected by default).", "Type a task, choose High, Medium or Low priority and press Add task.", "Tick the box when a task is finished; finished tasks move to the bottom.", "Switch days to plan ahead for the rest of the week."]}
    about={[{ q: "Why plan by priority?", a: "Doing High-priority work first means the tasks that matter most get done even on a busy day." },
      { q: "Where are my tasks saved?", a: "In this browser on this device. Clearing your browser data removes them." }]}
    related={["/homework-tracker", "/online-timetable-maker", "/pomodoro-focus-timer"]} />;
}
