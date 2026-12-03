import { createFileRoute } from "@tanstack/react-router";
import { RefolksStore } from "../components/RefolksStore";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Refolks — Virtual Store" },
      {
        name: "description",
        content:
          "Refolks — a virtual handbag boutique. Walk the showroom, inspect handcrafted bags in 360°, and explore Vietnamese ethnic textile heritage.",
      },
      { property: "og:title", content: "Refolks — Virtual Store" },
      {
        property: "og:description",
        content:
          "A virtual handbag boutique. Walk the showroom, inspect handcrafted bags in 360°, and explore Vietnamese ethnic textile heritage.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content:
          "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/3618624c-d173-46e3-aa51-a8476b55116f.png",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content:
          "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/3618624c-d173-46e3-aa51-a8476b55116f.png",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600&family=Syne:wght@700;800&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <RefolksStore />;
}
