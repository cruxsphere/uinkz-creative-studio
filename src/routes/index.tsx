import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/marketing/landing-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ProspectFlow — Your AI sales agent for LinkedIn" },
      {
        name: "description",
        content:
          "Find relevant LinkedIn prospects, start thoughtful conversations, and keep your lead pipeline moving with an autonomous AI sales agent.",
      },
      { property: "og:title", content: "ProspectFlow — Your AI sales agent for LinkedIn" },
      {
        property: "og:description",
        content:
          "Find relevant LinkedIn prospects, start thoughtful conversations, and keep your lead pipeline moving with an autonomous AI sales agent.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <LandingPage />;
}
