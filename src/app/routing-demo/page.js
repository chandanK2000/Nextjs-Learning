
import Link from "next/link";

const routingTopics = [
  {
    title: "Dynamic Routes",
    description: "Learn how to create dynamic URLs using [id].",
    path: "/blog/101",
    label: "[id]",
  },
  {
    title: "Nested Routes",
    description: "Learn how to create routes inside other routes.",
    path: "/dashboard/users",
    // path: "/dashboard/settings",
    // path: "/dashboard/reports",
    label: "Nested",
  },
  {
    title: "Route Groups",
    description: "Organize routes without affecting the URL.",
    // path: "/login",
    path: "/register",
    label: "(group)",
  },
  {
    title: "Private Folders",
    description: "Organize internal files using underscore folders.",
    path: "/contact",
    label: "_folder",
  },
  {
    title: "Catch-all Routes",
    description: "Capture multiple URL segments using [...slug].",
    path: "/docs/nextjs/routing",
    label: "[...slug]",
  },
  {
    title: "Optional Catch-all Routes",
    description: "Match a route with or without additional segments.",
    path: "/shop",
    label: "[[...slug]]",
  },
];

export default function RoutingDemoPage() {
  return (
    <section style={{ padding: "30px 20px" }}>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <p style={{ color: "#2563eb", fontWeight: "700" }}>
          NEXT.JS LEARNING
        </p>

        <h1 style={{ fontSize: "36px", fontWeight: "800" }}>
          App Router Playground
        </h1>

        <p style={{ color: "#64748b" }}>
          Explore and practice different routing concepts in Next.js.
        </p>
      </div>

      <div className="row g-4">
        {routingTopics.map((topic, index) => (
          <div className="col-md-6 col-lg-4" key={index}>
            <div
              style={{
                height: "100%",
                padding: "25px",
                border: "1px solid #e2e8f0",
                borderRadius: "14px",
                backgroundColor: "#fff",
              }}
            >
              <span style={{ color: "#2563eb", fontWeight: "700" }}>
                {topic.label}
              </span>

              <h2 style={{ fontSize: "21px", marginTop: "15px" }}>
                {topic.title}
              </h2>

              <p style={{ color: "#64748b", lineHeight: "1.7" }}>
                {topic.description}
              </p>

              {topic.path ? (
                <Link
                  href={topic.path}
                  style={{
                    color: "#2563eb",
                    fontWeight: "600",
                    textDecoration: "none",
                  }}
                >
                  Explore Demo →
                </Link>
              ) : (
                <span style={{ color: "#94a3b8" }}>
                  Coming soon
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
