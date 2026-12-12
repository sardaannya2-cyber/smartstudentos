import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { btnCls, ghostCls, inputCls, ToolPage } from "@/components/tools/ToolPage";
import { useStored } from "@/components/tools/useStored";
import { toolHead } from "@/lib/seo";

const P = "/online-timetable-maker" as const;
export const Route = createFileRoute("/online-timetable-maker")({
  staticData: { sitemap: true },
  head: () => toolHead(P, "Online Timetable Maker", "Free Online Timetable Maker for Students", "Make a weekly student timetable online for free. Add classes by day and time, view them in order and print your schedule."),
  component: Page,
});

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
type Slot = { id: number; day: string; start: string; end: string; subject: string; room: string };

function Maker() {
  const [slots, setSlots] = useStored<Slot[]>("studentos_tools_timetable", []);
  const [f, setF] = useState({ day: "Monday", start: "09:00", end: "10:00", subject: "", room: "" });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  return (
    <div>
      <form className="grid gap-2 sm:grid-cols-2" onSubmit={(e) => {
        e.preventDefault();
        if (!f.subject.trim() || f.end <= f.start) return;
        setSlots([...slots, { id: Date.now(), ...f, subject: f.subject.trim(), room: f.room.trim() }]);
        setF({ ...f, subject: "", room: "" });
      }}>
        <label className="text-sm font-bold">Day<select className={inputCls + " mt-1"} value={f.day} onChange={set("day")}>{DAYS.map((d) => <option key={d}>{d}</option>)}</select></label>
        <label className="text-sm font-bold">Subject<input className={inputCls + " mt-1"} placeholder="e.g. Physics" value={f.subject} onChange={set("subject")} /></label>
        <label className="text-sm font-bold">Starts<input type="time" className={inputCls + " mt-1"} value={f.start} onChange={set("start")} /></label>
        <label className="text-sm font-bold">Ends<input type="time" className={inputCls + " mt-1"} value={f.end} onChange={set("end")} /></label>
        <label className="text-sm font-bold sm:col-span-2">Room or note (optional)<input className={inputCls + " mt-1"} value={f.room} onChange={set("room")} /></label>
        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <button className={btnCls}>Add class</button>
          <button type="button" className={ghostCls} onClick={() => window.print()}>Print timetable</button>
        </div>
        {f.end <= f.start && <p className="text-sm text-destructive sm:col-span-2">End time must be after start time.</p>}
      </form>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DAYS.map((d) => {
          const list = slots.filter((s) => s.day === d).sort((a, b) => a.start.localeCompare(b.start));
          if (!list.length) return null;
          return (
            <div key={d} className="rounded-xl bg-secondary/60 p-3">
              <h3 className="font-bold">{d}</h3>
              <ul className="mt-2 space-y-1 text-sm">
                {list.map((s) => (
                  <li key={s.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-2">
                    <span className="font-semibold tabular-nums">{s.start}–{s.end}</span>
                    <span className="min-w-0 break-words">{s.subject}{s.room && <span className="text-muted-foreground"> · {s.room}</span>}</span>
                    <button aria-label={`Delete ${s.subject}`} className="text-muted-foreground" onClick={() => setSlots(slots.filter((x) => x.id !== s.id))}>✕</button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      {!slots.length && <p className="mt-4 text-sm text-muted-foreground">Your timetable is empty. Add your first class above.</p>}
    </div>
  );
}

function Page() {
  return <ToolPage path={P} title="Online Timetable Maker"
    intro="Build your weekly class or study timetable in a few minutes, see every day in time order, and print it."
    tool={<Maker />}
    steps={["Choose the day, subject, start and end time.", "Optionally add a room number or teacher.", "Press Add class. Classes are grouped by day and sorted by time.", "Use Print timetable to print it or save it as a PDF."]}
    about={[{ q: "Can I use it for study sessions too?", a: "Yes. Add revision blocks the same way as classes to build a full weekly study schedule." },
      { q: "Is my timetable saved?", a: "It is saved in this browser, so it is still there when you come back on the same device. Clearing browser data removes it; it does not sync across devices." },
      { q: "Can I edit a class time?", a: "Delete the old class and add it again with the new time. The end time must be later than the start time." },
      { q: "How do I balance classes and revision?", a: "Add fixed classes first, then enter revision blocks in the gaps. Use a subject or note to identify the topic you want to study." }]}
    related={["/free-student-planner", "/student-attendance-calculator", "/exam-countdown"]} />;
}
