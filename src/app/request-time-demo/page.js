export const dynamic = "force-dynamic";

export default function RequestTimeDemo() {
  const currentTime = new Date().toLocaleString();

  return (
    <div style={{ padding: "30px" }}>
      <h1>Request-Time Rendering Demo</h1>

      <p>Page rendered at request time.</p>

      <h2>Server Time: {currentTime}</h2>
    </div>
  );
}