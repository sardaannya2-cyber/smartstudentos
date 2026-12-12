
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  btnCls,
  ghostCls,
  inputCls,
  ToolPage,
} from "@/components/tools/ToolPage";
import { useStored } from "@/components/tools/useStored";
import { toolHead } from "@/lib/seo";

const P = "/online-timetable-maker" as const;

const TITLE = "Free Online Timetable Maker for Students | StudentOS";

const DESC =
  "Create a free weekly student timetable online with StudentOS. Organize classes, subjects and study sessions by day and time, then print your schedule.";

export const Route = createFileRoute("/online-timetable-maker")({
  staticData: { sitemap: true },
  head: () =>
    toolHead(
      P,
      "Online Timetable Maker",
      TITLE,
      DESC
    ),
  component: Page,
});

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

type Slot = {
  id: number;
  day: string;
  start: string;
  end: string;
  subject: string;
  room: string;
};

function Maker() {
  const [slots, setSlots] = useStored<Slot[]>(
    "studentos_tools_timetable",
    []
  );

  const [f, setF] = useState({
    day: "Monday",
    start: "09:00",
    end: "10:00",
    subject: "",
    room: "",
  });

  const set =
    (k: keyof typeof f) =>
    (e: { target: { value: string } }) =>
      setF({ ...f, [k]: e.target.value });

  return (
    <div>
      <form
        className="grid gap-2 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();

          if (!f.subject.trim() || f.end <= f.start) return;

          setSlots([
            ...slots,
            {
              id: Date.now(),
              ...f,
              subject: f.subject.trim(),
              room: f.room.trim(),
            },
          ]);

          setF({
            ...f,
            subject: "",
            room: "",
          });
        }}
      >
        <label className="text-sm font-bold">
          Day
          <select
            className={inputCls + " mt-1"}
            value={f.day}
            onChange={set("day")}
          >
            {DAYS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>

        <label className="text-sm font-bold">
          Subject
          <input
            className={inputCls + " mt-1"}
            placeholder="e.g. Physics"
            value={f.subject}
            onChange={set("subject")}
          />
        </label>

        <label className="text-sm font-bold">
          Starts
          <input
            type="time"
            className={inputCls + " mt-1"}
            value={f.start}
            onChange={set("start")}
          />
        </label>

        <label className="text-sm font-bold">
          Ends
          <input
            type="time"
            className={inputCls + " mt-1"}
            value={f.end}
            onChange={set("end")}
          />
        </label>

        <label className="text-sm font-bold sm:col-span-2">
          Room or note (optional)
          <input
            className={inputCls + " mt-1"}
            value={f.room}
            onChange={set("room")}
          />
        </label>

        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <button type="submit" className={btnCls}>
            Add Class
          </button>

          <button
            type="button"
            className={ghostCls}
            onClick={() => window.print()}
          >
            Print Timetable
          </button>
        </div>

        {f.end <= f.start && (
          <p className="text-sm text-destructive sm:col-span-2">
            End time must be after start time.
          </p>
        )}
      </form>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DAYS.map((d) => {
          const list = slots
            .filter((s) => s.day === d)
            .sort((a, b) => a.start.localeCompare(b.start));

          if (!list.length) return null;

          return (
            <div
              key={d}
              className="rounded-xl bg-secondary/60 p-3"
            >
              <h3 className="font-bold">{d}</h3>

              <ul className="mt-2 space-y-1 text-sm">
                {list.map((s) => (
                  <li
                    key={s.id}
                    className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-2"
                  >
                    <span className="font-semibold tabular-nums">
                      {s.start}–{s.end}
                    </span>

                    <span className="min-w-0 break-words">
                      {s.subject}
                      {s.room && (
                        <span className="text-muted-foreground">
                          {" · "}{s.room}
                        </span>
                      )}
                    </span>

                    <button
                      type="button"
                      aria-label={`Delete ${s.subject}`}
                      className="text-muted-foreground"
                      onClick={() =>
                        setSlots(
                          slots.filter((x) => x.id !== s.id)
                        )
                      }
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {!slots.length && (
        <p className="mt-4 text-sm text-muted-foreground">
          Your timetable is empty. Add your first class above.
        </p>
      )}
    </div>
  );
}

function Page() {
  return (
    <ToolPage
      path={P}
      title="Online Timetable Maker"
      heading="Free Online Timetable Maker for Students"
      intro="Create a weekly class or study timetable with StudentOS, a free online timetable maker. Add subjects, choose days, set start and end times, organize your weekly schedule and print your timetable."
      tool={<Maker />}
      extra={<Landing />}
      steps={[
        "Choose the day for your class or study session.",
        "Enter the subject and select the start and end times.",
        "Optionally add a room number, teacher or note.",
        "Press Add Class to save your timetable entry.",
        "Use Print Timetable to print your schedule or save it as a PDF.",
      ]}
      about={[
        {
          q: "Can I use it for study sessions too?",
          a: "Yes. Add revision blocks and study sessions just like regular classes to build a weekly study schedule.",
        },
        {
          q: "Is my timetable saved?",
          a: "Your timetable is saved in this browser on your device. Clearing browser data may remove it. It does not sync across devices.",
        },
        {
          q: "Can I edit a class time?",
          a: "Delete the old class and add it again with the updated time. The end time must be later than the start time.",
        },
        {
          q: "Can I print my student timetable?",
          a: "Yes. Use the Print Timetable button to print your schedule or save it as a PDF using your browser's print options.",
        },
        {
          q: "Can I create a timetable for all seven days?",
          a: "Yes. You can add timetable entries for Monday through Sunday.",
        },
      ]}
      related={[
        "/free-student-planner",
        "/student-attendance-calculator",
        "/exam-countdown",
      ]}
    />
  );
}

const benefits = [
  {
    heading: "Organize Your Weekly Classes",
    description:
      "Add subjects to different days and arrange your classes according to their start times.",
  },
  {
    heading: "Plan Daily Study Sessions",
    description:
      "Add revision blocks and study sessions to organize your academic routine.",
  },
  {
    heading: "Manage Your Time",
    description:
      "Set start and end times for each activity to see how your weekly schedule is organized.",
  },
  {
    heading: "Print Your Timetable",
    description:
      "Print your completed timetable or save it as a PDF using your browser.",
  },
];

const audiences = [
  {
    heading: "School Students",
    description:
      "Organize school subjects, class timings, homework periods and revision sessions.",
  },
  {
    heading: "College Students",
    description:
      "Arrange lectures, practical classes and study sessions throughout the week.",
  },
  {
    heading: "University Students",
    description:
      "Create a weekly schedule for lectures, academic activities and independent study.",
  },
  {
    heading: "Competitive Exam Aspirants",
    description:
      "Organize subject-wise preparation, practice sessions and revision blocks.",
  },
];

const faqs = [
  {
    q: "What is an online timetable maker?",
    a: "An online timetable maker is a tool that helps you organize classes and activities by day and time. StudentOS lets you create and view a weekly timetable in your browser.",
  },
  {
    q: "Is the StudentOS timetable maker free?",
    a: "Yes. The StudentOS online timetable maker is free to use without requiring a subscription.",
  },
  {
    q: "Can I create a weekly study timetable?",
    a: "Yes. You can add classes and study sessions for all seven days of the week.",
  },
  {
    q: "Can I add multiple subjects?",
    a: "Yes. Add as many timetable entries as you need, with a subject and time for each entry.",
  },
  {
    q: "Can I print my timetable?",
    a: "Yes. Use the Print Timetable button to print your weekly schedule or save it as a PDF.",
  },
  {
    q: "Can I use this timetable maker on mobile?",
    a: "Yes. StudentOS is designed to work in modern mobile and desktop browsers.",
  },
  {
    q: "Do I need an account to create a timetable?",
    a: "No account is required to use the timetable maker.",
  },
  {
    q: "Where is my timetable data stored?",
    a: "Your timetable entries are saved in your browser on your device. They do not automatically sync across devices.",
  },
];

function Landing() {
  return (
    <>
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Create Your Weekly Study Timetable Online
        </h2>

        <p className="mt-3 text-muted-foreground">
          A well-organized timetable helps you understand how
          your time is divided between classes, revision and
          other academic activities. Instead of keeping your
          schedule in different places, organize it in one
          weekly timetable.
        </p>

        <p className="mt-3 text-muted-foreground">
          With the StudentOS timetable maker, you can select
          a day, add a subject, choose start and end times
          and include an optional room or note. Your entries
          are grouped by day and displayed in time order.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Benefits of Using an Online Timetable Maker
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {benefits.map((item) => (
            <article
              key={item.heading}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <h3 className="text-lg font-bold">
                {item.heading}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          How to Make an Effective Study Timetable
        </h2>

        <ol className="mt-4 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Start by adding your fixed school or college classes.</li>
          <li>Identify available time for independent study.</li>
          <li>Add subject-wise revision and practice sessions.</li>
          <li>Keep your schedule realistic and manageable.</li>
          <li>Review your weekly timetable and update it when needed.</li>
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">
          Who Can Use This Student Timetable Maker?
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
          Organize more parts of your academic routine with
          other StudentOS tools.
        </p>

        <ul className="mt-4 space-y-3">
          <li>
            <Link
              to="/free-student-planner"
              className="font-bold text-primary hover:underline"
            >
              Free Student Planner →
            </Link>
            <p className="text-sm text-muted-foreground">
              Organize daily tasks and study priorities.
            </p>
          </li>

          <li>
            <Link
              to="/homework-tracker"
              className="font-bold text-primary hover:underline"
            >
              Homework Tracker →
            </Link>
            <p className="text-sm text-muted-foreground">
              Track assignments, subjects and deadlines.
            </p>
          </li>

          <li>
            <Link
              to="/student-attendance-calculator"
              className="font-bold text-primary hover:underline"
            >
              Student Attendance Calculator →
            </Link>
            <p className="text-sm text-muted-foreground">
              Calculate your attendance percentage.
            </p>
          </li>

          <li>
            <Link
              to="/exam-countdown"
              className="font-bold text-primary hover:underline"
            >
              Exam Countdown →
            </Link>
            <p className="text-sm text-muted-foreground">
              Keep track of upcoming examination dates.
            </p>
          </li>
        </ul>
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
