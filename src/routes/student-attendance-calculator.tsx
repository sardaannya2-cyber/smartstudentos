
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { inputCls, ToolPage } from "@/components/tools/ToolPage";
import { calcAttendance } from "@/lib/attendance";
import { toolHead } from "@/lib/seo";

const P = "/student-attendance-calculator" as const;

export const Route = createFileRoute("/student-attendance-calculator")({
  staticData: { sitemap: true },
  head: () =>
    toolHead(
      P,
      "Student Attendance Calculator – Free Online Tool",
      "Free Student Attendance Calculator",
      "Calculate your attendance percentage online for free. Find how many classes you need to attend to reach 75% attendance or how many classes you can miss. Fast, accurate and easy to use."
    ),
  component: Page,
});

function Calc() {
  const [attended, setAttended] = useState("30");
  const [total, setTotal] = useState("40");
  const [target, setTarget] = useState("75");

  const a = Number(attended);
  const t = Number(total);
  const goal = Number(target);

  const valid =
    attended.trim() !== "" &&
    total.trim() !== "" &&
    target.trim() !== "" &&
    Number.isInteger(a) &&
    Number.isInteger(t) &&
    a >= 0 &&
    t > 0 &&
    a <= t &&
    Number.isFinite(goal) &&
    goal > 0 &&
    goal <= 100;

  const r = valid ? calcAttendance(a, t, goal) : null;

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-sm font-bold">
          Classes attended
          <input
            type="number"
            min={0}
            max={100000}
            step={1}
            inputMode="numeric"
            className={inputCls + " mt-1"}
            value={attended}
            onChange={(e) => setAttended(e.target.value)}
            aria-label="Number of classes attended"
          />
        </label>

        <label className="text-sm font-bold">
          Total classes held
          <input
            type="number"
            min={1}
            max={100000}
            step={1}
            inputMode="numeric"
            className={inputCls + " mt-1"}
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            aria-label="Total number of classes held"
          />
        </label>

        <label className="text-sm font-bold">
          Target attendance (%)
          <input
            type="number"
            min={1}
            max={100}
            step="any"
            inputMode="decimal"
            className={inputCls + " mt-1"}
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            aria-label="Required attendance percentage"
          />
        </label>
      </div>

      <div
        aria-live="polite"
        className="mt-5 rounded-xl bg-secondary p-4 text-secondary-foreground"
      >
        {r ? (
          <>
            <p className="text-sm font-semibold opacity-80">
              Your current attendance
            </p>

            <p className="mt-1 text-3xl font-extrabold">
              {r.percent.toFixed(2)}%
            </p>

            <p className="mt-3 font-semibold">
              {r.needed > 0
                ? Number.isFinite(r.needed)
                  ? `Attend the next ${r.needed} ${
                      r.needed === 1 ? "class" : "classes"
                    } consecutively to reach ${goal}% attendance.`
                  : "Your target cannot be reached by attending future classes."
                : r.canSkip > 0
                  ? `You can miss ${r.canSkip} ${
                      r.canSkip === 1 ? "class" : "classes"
                    } and remain at or above ${goal}% attendance.`
                  : `You are exactly on your target of ${goal}%. Attending your next class will help maintain your attendance.`}
            </p>

            <p className="mt-2 text-sm opacity-80">
              {a} classes attended out of {t} total classes.
            </p>
          </>
        ) : (
          <p className="font-semibold">
            Please enter valid numbers. Classes attended must be a whole
            number between 0 and total classes. Total classes must be
            greater than zero, and target attendance must be between
            1% and 100%.
          </p>
        )}
      </div>
    </div>
  );
}

function Page() {
  return (
    <ToolPage
      path={P}
      title="Student Attendance Calculator"
      intro="Calculate your current attendance percentage instantly. Find out how many classes you need to attend to reach 75% attendance or how many classes you can miss while staying above your required attendance percentage."
      tool={<Calc />}
      steps={[
        "Enter the number of classes you have attended.",
        "Enter the total number of classes conducted so far.",
        "Enter your required attendance percentage, such as 75%.",
        "Instantly see your attendance percentage and the number of classes you need to attend or can miss.",
      ]}
      about={[
        {
          q: "How do I calculate my attendance percentage?",
          a: "Divide the number of classes attended by the total number of classes held and multiply by 100. For example, if you attend 30 out of 40 classes, your attendance is 75%.",
        },
        {
          q: "How many classes do I need to attend to reach 75% attendance?",
          a: "Enter your current attended classes and total classes, then set your target to 75%. The calculator finds the minimum number of consecutive upcoming classes you must attend to reach your target.",
        },
        {
          q: "How many classes can I miss and maintain 75% attendance?",
          a: "Enter your attendance details and set the target to 75%. If your current attendance is above the target, the calculator estimates how many consecutive upcoming classes you can miss while maintaining the required percentage.",
        },
        {
          q: "Can I calculate attendance for a target other than 75%?",
          a: "Yes. You can enter any target between 1% and 100%. This makes the calculator useful for different school, college and university attendance requirements.",
        },
        {
          q: "What is the formula for attendance percentage?",
          a: "Attendance Percentage = (Classes Attended ÷ Total Classes Held) × 100.",
        },
        {
          q: "Does this student attendance calculator work for college?",
          a: "Yes. Students in schools, colleges and universities can use this free attendance calculator to calculate their attendance percentage and plan their upcoming classes.",
        },
        {
          q: "Can I calculate attendance separately for each subject?",
          a: "Yes. Enter the attended and total classes for one subject at a time. Repeat the calculation for each subject to track individual attendance percentages.",
        },
        {
          q: "What assumptions does this attendance calculator make?",
          a: "The calculator assumes every class has equal weight. Future classes needed assumes you attend every upcoming class, while classes you can miss assumes you miss consecutive upcoming classes. Always verify your official attendance records and institution rules.",
        },
      ]}
      related={[
        "/online-timetable-maker",
        "/free-student-planner",
        "/exam-countdown",
      ]}
    />
  );
}
