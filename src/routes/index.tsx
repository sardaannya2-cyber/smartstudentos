import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import studentCss from "../studentos/studentos.css?url";
import { markup } from "../studentos/markup";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StudentOS — Your student life, organized" },
      { name: "description", content: "Plan tasks, timetable, attendance, exams, focus sessions and notes in one student workspace." },
      { name: "theme-color", content: "#f4f5ff" },
      { property: "og:title", content: "StudentOS — Your student life, organized" },
      { property: "og:description", content: "Plan tasks, timetable, attendance, exams, focus sessions and notes in one student workspace." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@600;700;800&display=swap" },
      { rel: "stylesheet", href: studentCss },
    ],
  }),
  component: Index,
});

let started = false;

function Index() {
  useEffect(() => {
    if (started) return;
    started = true;
    void import("../studentos/app.js").then((m) => m.initStudentOS());
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
