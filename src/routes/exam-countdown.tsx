import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { btnCls, inputCls, ToolPage } from "@/components/tools/ToolPage";
import { useStored } from "@/components/tools/useStored";
import { daysUntil } from "@/lib/attendance";
import { toolHead } from "@/lib/seo";

const P = "/exam-countdown" as const;
export const Route = createFileRoute("/exam-countdown")({
  staticData: { sitemap: true },
  head: () => toolHead(P, "Exam Countdown", "Free Exam Countdown Planner – StudentOS", "Free exam countdown for students. Add your exam dates and see how many days and weeks are left to prepare for each one."),
  component: Page,
});

type Exam = { id: number; name: string; date: string };

function Countdown() {
  const [exams, setExams] = useStored<Exam[]>("studentos_tools_exams", []);
  const [f, setF] = useState({ name: "", date: "" });
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const list = [...exams].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div>
      <form className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]" onSubmit={(e) => {
        e.preventDefault();
        if (!f.name.trim() || !f.date) return;
        setExams([...exams, { id: Date.now(), name: f.name.trim(), date: f.date }]); setF({ name: "", date: "" });
      }}>
        <input aria-label="Exam name" placeholder="Exam, e.g. Chemistry final" className={inputCls} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input aria-label="Exam date" type="date" className={inputCls} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />
        <button className={btnCls}>Add exam</button>
      </form>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {list.map((x) => {
          const d = now ? daysUntil(x.date, now) : null;
          return (
            <div key={x.id} className={"rounded-xl p-4 " + (d !== null && d >= 0 && d <= 7 ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                <p className="min-w-0 break-words font-bold">{x.name}</p>
                <button aria-label={`Delete ${x.name}`} onClick={() => setExams(exams.filter((e) => e.id !== x.id))}>✕</button>
              </div>
              <p className="mt-2 text-3xl font-extrabold">
                {d === null ? "…" : d < 0 ? "Finished" : d === 0 ? "Today" : `${d} day${d === 1 ? "" : "s"}`}
              </p>
              <p className="text-sm opacity-80">
                {new Date(x.date + "T00:00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
                {d !== null && d >= 7 && ` · about ${Math.floor(d / 7)} week${d >= 14 ? "s" : ""}`}
              </p>
            </div>
          );
        })}
      </div>
      {!exams.length && <p className="mt-4 text-sm text-muted-foreground">Add an exam to start the countdown.</p>}
    </div>
  );
}

function Page() {
  return <ToolPage path={P} title="Exam Countdown"
    intro="Know exactly how much time you have left to prepare. Add each exam and see a live count of days remaining."
    tool={<Countdown />}
    steps={["Enter the exam name and its date.", "Press Add exam. Exams are listed from soonest to latest.", "Exams within the next 7 days are highlighted.", "Delete an exam once it's over, or leave it marked Finished."]}
    about={[{ q: "How should I use the days left?", a: "Divide your syllabus across the days remaining and block revision time with the timetable maker." },
      { q: "Does it count today?", a: "No. \"1 day\" means the exam is tomorrow, and \"Today\" means it is today." },
      { q: "Can I track more than one exam?", a: "Yes. Add each exam separately. They appear in date order, and exams within the next seven days are highlighted." },
      { q: "Does this exam planner send reminders?", a: "No. It shows the countdown when you open the page; it does not send notifications. Reopen or refresh the page for a new day's countdown." }]}
    related={["/pomodoro-focus-timer", "/online-timetable-maker", "/homework-tracker"]} />;
}
