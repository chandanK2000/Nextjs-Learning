export const dynamic = "force-static";

export default function StaticPage() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Static Rendering</h1>

      <p>This page can be generated ahead of time.</p>

      <p>Same content can be served to multiple visitors.</p>
    </div>
  );
}