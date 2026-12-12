import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { btnCls, inputCls, ToolPage } from "@/components/tools/ToolPage";
import { useStored } from "@/components/tools/useStored";
import { daysUntil } from "@/lib/attendance";
import { toolHead } from "@/lib/seo";

const P = "/homework-tracker" as const;
export const Route = createFileRoute("/homework-tracker")({
  staticData: { sitemap: true },
  head: () => toolHead(P, "Homework Tracker", "Free Homework Tracker for Students", "Free online homework tracker. Log assignments by subject and due date, see what is overdue or due soon, and mark work as done."),
  component: Page,
});

type Hw = { id: number; title: string; subject: string; due: string; done: boolean };

function Tracker() {
  const [items, setItems] = useStored<Hw[]>("studentos_tools_homework", []);
  const [f, setF] = useState({ title: "", subject: "", due: "" });
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const list = [...items].sort((a, b) => Number(a.done) - Number(b.done) || a.due.localeCompare(b.due));
  const label = (h: Hw) => {
    if (h.done) return "Done";
    if (!now) return "";
    const d = daysUntil(h.due, now);
    return d < 0 ? `Overdue by ${-d} day${d === -1 ? "" : "s"}` : d === 0 ? "Due today" : d === 1 ? "Due tomorrow" : `Due in ${d} days`;
  };
  return (
    <div>
      <form className="grid gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto_auto]" onSubmit={(e) => {
        e.preventDefault();
        if (!f.title.trim() || !f.due) return;
        setItems([...items, { id: Date.now(), title: f.title.trim(), subject: f.subject.trim(), due: f.due, done: false }]);
        setF({ title: "", subject: "", due: "" });
      }}>
        <input aria-label="Homework" placeholder="Homework, e.g. Essay draft" className={inputCls} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
        <input aria-label="Subject" placeholder="Subject" className={inputCls} value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} />
        <input aria-label="Due date" type="date" className={inputCls} value={f.due} onChange={(e) => setF({ ...f, due: e.target.value })} />
        <button className={btnCls}>Add</button>
      </form>
      <ul className="mt-4 space-y-2">
        {list.map((h) => {
          const l = label(h);
          return (
            <li key={h.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-secondary/60 px-3 py-2">
              <input type="checkbox" aria-label={`Done: ${h.title}`} checked={h.done} onChange={() => setItems(items.map((x) => x.id === h.id ? { ...x, done: !x.done } : x))} />
              <div className="min-w-0">
                <p className={"break-words font-semibold " + (h.done ? "line-through text-muted-foreground" : "")}>{h.title}</p>
                <p className={"text-xs " + (l.startsWith("Overdue") ? "font-bold text-destructive" : "text-muted-foreground")}>{[h.subject, l].filter(Boolean).join(" · ")}</p>
              </div>
              <button aria-label={`Delete ${h.title}`} className="text-muted-foreground" onClick={() => setItems(items.filter((x) => x.id !== h.id))}>✕</button>
            </li>
          );
        })}
      </ul>
      {!items.length && <p className="mt-4 text-sm text-muted-foreground">No homework yet. Add your first assignment above.</p>}
    </div>
  );
}

function Page() {
  return <ToolPage path={P} title="Homework Tracker"
    intro="Keep every assignment in one list, sorted by due date, so nothing slips past a deadline."
    tool={<Tracker />}
    steps={["Type the homework, the subject and pick the due date.", "Press Add. The list is sorted with the nearest deadline first.", "Overdue work is highlighted so you can catch up.", "Tick the box when you hand it in."]}
    about={[{ q: "What counts as due soon?", a: "Each item shows how many days are left, and work due today or tomorrow is labelled clearly." },
      { q: "Can I plan when to do it?", a: "Use the Free Student Planner to schedule homework into specific days. Entries in the two tools are separate, so add the task to your planner yourself." },
      { q: "How do I track an assignment with several steps?", a: "Add separate entries for research, drafting and review, with their own due dates. Mark each step done as you finish it." },
      { q: "Will my homework list appear on another device?", a: "No. It is saved only in this browser. There is no account or cross-device sync, and clearing browser data removes your list." }]}
    related={["/free-student-planner", "/exam-countdown", "/pomodoro-focus-timer"]} />;
}
