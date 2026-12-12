import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { inputCls, ToolPage } from "@/components/tools/ToolPage";
import { calcAttendance } from "@/lib/attendance";
import { toolHead } from "@/lib/seo";

const P = "/student-attendance-calculator" as const;
export const Route = createFileRoute("/student-attendance-calculator")({
  staticData: { sitemap: true },
  head: () => toolHead(P, "Student Attendance Calculator", "Student Attendance Calculator – Free Online", "Calculate your attendance percentage, how many classes you must attend to reach 75% (or any target) and how many you can miss."),
  component: Page,
});

function Calc() {
  const [attended, setAttended] = useState("30");
  const [total, setTotal] = useState("40");
  const [target, setTarget] = useState("75");
  const r = calcAttendance(Number(attended), Number(total), Number(target));
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-sm font-bold">Classes attended<input type="number" min={0} inputMode="numeric" className={inputCls + " mt-1"} value={attended} onChange={(e) => setAttended(e.target.value)} /></label>
        <label className="text-sm font-bold">Total classes held<input type="number" min={1} inputMode="numeric" className={inputCls + " mt-1"} value={total} onChange={(e) => setTotal(e.target.value)} /></label>
        <label className="text-sm font-bold">Target %<input type="number" min={1} max={100} inputMode="numeric" className={inputCls + " mt-1"} value={target} onChange={(e) => setTarget(e.target.value)} /></label>
      </div>
      <div aria-live="polite" className="mt-5 rounded-xl bg-secondary p-4 text-secondary-foreground">
        {r ? (
          <>
            <p className="text-3xl font-extrabold">{r.percent.toFixed(2)}%</p>
            <p className="mt-1 font-semibold">
              {r.needed > 0
                ? Number.isFinite(r.needed)
                  ? `Attend the next ${r.needed} class${r.needed === 1 ? "" : "es"} in a row to reach ${target}%.`
                  : `A 100% target can't be reached after missing a class.`
                : r.canSkip > 0
                  ? `You can miss ${r.canSkip} class${r.canSkip === 1 ? "" : "es"} and still stay at ${target}% or above.`
                  : `You are exactly on target. Missing the next class would drop you below ${target}%.`}
            </p>
          </>
        ) : (
          <p className="font-semibold">Enter valid numbers: attended can't be more than total, and the target must be 1–100.</p>
        )}
      </div>
    </div>
  );
}

function Page() {
  return <ToolPage path={P} title="Student Attendance Calculator"
    intro="Find your current attendance percentage and exactly how many classes you need to attend, or can afford to miss, to stay above your target."
    tool={<Calc />}
    steps={["Enter how many classes you attended.", "Enter the total number of classes held so far.", "Set the attendance percentage required by your school or college.", "Read your percentage and the classes needed or allowed to miss."]}
    about={[{ q: "How is attendance percentage calculated?", a: "Attendance % = classes attended ÷ total classes × 100. For example, 30 of 40 classes is 75%." },
      { q: "How are classes needed worked out?", a: "It finds the smallest number of extra classes, all attended, that brings attended ÷ total up to your target." },
      { q: "Track every subject", a: "The full StudentOS workspace lets you mark present or absent per subject and keeps a running percentage." },
      { q: "Can I use a target other than 75%?", a: "Yes. Enter a target from 1 to 100 based on your school's or college's actual requirement. Calculate each subject separately if their rules differ." },
      { q: "What assumptions does the calculation make?", a: "Every class counts equally. Classes needed assumes you attend every upcoming class; classes you can miss assumes you miss those next classes. Check official records and attendance rules before deciding to skip a class." }]}
    related={["/online-timetable-maker", "/free-student-planner", "/exam-countdown"]} />;
}
