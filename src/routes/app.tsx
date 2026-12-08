import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import studentCss from "../studentos/studentos.css?url";
import { markup } from "../studentos/markup";

export const Route = createFileRoute("/app")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Your workspace — StudentOS" },
      { name: "description", content: "Your private StudentOS workspace. Everything here is saved only in this browser." },
      { name: "robots", content: "noindex, nofollow" },
      { name: "theme-color", content: "#f4f5ff" },
      { property: "og:title", content: "Your workspace — StudentOS" },
      { property: "og:description", content: "Your private StudentOS workspace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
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
