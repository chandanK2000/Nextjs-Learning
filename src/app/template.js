export default function Template({ children }) {
  return (
    <div>
      <header
        style={{
          backgroundColor: "#2563eb",
          color: "white",
          padding: "15px",
        }}
      >
        <h2>My Application Template</h2>
      </header>

      <main style={{ padding: "20px" }}>
        {children}
      </main>
    </div>
  );
}