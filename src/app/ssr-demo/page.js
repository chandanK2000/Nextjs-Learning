export const dynamic = "force-dynamic";

export default function SSRDemoPage() {
  const currentTime = new Date().toLocaleTimeString();

  return (
    <div style={{ padding: "30px" }}>
      <h1>Server-Side Rendering Demo</h1>

      <p>This page is rendered on the server.</p>

      <h2>Server Time: {currentTime}</h2>
    </div>
  );
}