import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { btnCls, ghostCls, ToolPage } from "@/components/tools/ToolPage";
import { useStored } from "@/components/tools/useStored";
import { toolHead } from "@/lib/seo";

const P = "/pomodoro-focus-timer" as const;
export const Route = createFileRoute("/pomodoro-focus-timer")({
  staticData: { sitemap: true },
  head: () => toolHead(P, "Pomodoro Focus Timer", "Free Pomodoro Timer for Studying – StudentOS", "Free Pomodoro timer for students: 25-minute focus sessions with 5 and 15-minute breaks. Track how many sessions you complete today."),
  component: Page,
});

const MODES = { focus: { label: "Focus", min: 25 }, short: { label: "Short break", min: 5 }, long: { label: "Long break", min: 15 } } as const;
type Mode = keyof typeof MODES;

function Timer() {
  const [mode, setMode] = useState<Mode>("focus");
  const [left, setLeft] = useState(MODES.focus.min * 60);
  const [running, setRunning] = useState(false);
  const [log, setLog] = useStored<{ day: string; count: number }>("studentos_tools_pomodoro", { day: "", count: 0 });
  const endAt = useRef(0);
  const today = new Date().toLocaleDateString("en-CA");
  const count = log.day === today ? log.count : 0;

  useEffect(() => {
    if (!running) return;
    endAt.current = Date.now() + left * 1000;
    const id = setInterval(() => {
      const s = Math.max(0, Math.round((endAt.current - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) {
        setRunning(false);
        if (mode === "focus") {
          const next = count + 1;
          setLog({ day: today, count: next });
          switchMode(next % 4 === 0 ? "long" : "short");
        } else switchMode("focus");
        try { new AudioContext().resume(); } catch { /* no sound */ }
      }
    }, 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  useEffect(() => {
    const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
    document.title = running ? `${mm}:${ss} · ${MODES[mode].label}` : "Free Pomodoro Timer for Studying – StudentOS";
  }, [left, running, mode]);

  function switchMode(m: Mode) { setMode(m); setLeft(MODES[m].min * 60); }
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  return (
    <div className="text-center">
      <div role="tablist" aria-label="Timer mode" className="inline-flex flex-wrap justify-center gap-2">
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? btnCls : ghostCls} onClick={() => { setRunning(false); switchMode(m); }}>
            {MODES[m].label}
          </button>
        ))}
      </div>
      <p aria-live="off" className="mt-6 text-7xl font-extrabold tabular-nums sm:text-8xl">{mm}:{ss}</p>
      <div className="mt-6 flex justify-center gap-2">
        <button className={btnCls} onClick={() => setRunning(!running)}>{running ? "Pause" : "Start"}</button>
        <button className={ghostCls} onClick={() => { setRunning(false); setLeft(MODES[mode].min * 60); }}>Reset</button>
      </div>
      <p className="mt-5 text-sm font-semibold">Focus sessions completed today: {count}</p>
    </div>
  );
}

function Page() {
  return <ToolPage path={P} title="Pomodoro Focus Timer"
    intro="Study in short, focused blocks: 25 minutes of work, then a short break. After four sessions, take a longer break."
    tool={<Timer />}
    steps={["Pick one task to work on and press Start.", "Work until the 25-minute timer ends, without checking your phone.", "Take the 5-minute break the timer switches to.", "After every fourth focus session the timer suggests a 15-minute break."]}
    about={[{ q: "What is the Pomodoro Technique?", a: "A time-management method developed by Francesco Cirillo that splits work into focused intervals separated by short breaks." },
      { q: "Does the timer keep going in another tab?", a: "Yes. It counts from the clock, and the browser tab title shows the time left." },
      { q: "Do breaks start automatically?", a: "The timer selects a five-minute break after a focus session, or a fifteen-minute break after every fourth session. Press Start to begin the selected break." },
      { q: "What does the study time tracker save?", a: "It saves the number of completed focus sessions for the current day in this browser. It is not a record of partial sessions or a cross-device study history." }]}
    related={["/exam-countdown", "/homework-tracker", "/free-student-planner"]} />;
}
