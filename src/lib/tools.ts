export const TOOLS = [
  { to: "/free-student-planner", name: "Free Student Planner", blurb: "Plan each day's tasks by priority." },
  { to: "/online-timetable-maker", name: "Online Timetable Maker", blurb: "Build a weekly class timetable." },
  { to: "/student-attendance-calculator", name: "Student Attendance Calculator", blurb: "Find your attendance % and classes needed." },
  { to: "/homework-tracker", name: "Homework Tracker", blurb: "Track homework with subjects and due dates." },
  { to: "/exam-countdown", name: "Exam Countdown", blurb: "See days left until each exam." },
  { to: "/pomodoro-focus-timer", name: "Pomodoro Focus Timer", blurb: "Study in focused 25-minute blocks." },
] as const;
export type ToolPath = (typeof TOOLS)[number]["to"];
