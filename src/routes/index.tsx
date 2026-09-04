import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Activate Your AI Manager | Munafah Signup" },
      {
        name: "description",
        content:
          "Create your Munafah account: choose a plan, verify your phone, and start finding international buyers with your AI manager.",
      },
      { property: "og:title", content: "Activate Your AI Manager | Munafah Signup" },
      {
        property: "og:description",
        content:
          "Create your Munafah account: choose a plan, verify your phone, and start finding international buyers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/signup.html"
      title="Munafah signup"
      style={{ width: "100%", height: "100vh", border: "none", display: "block" }}
    />
  );
}
