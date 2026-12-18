import { Suspense } from "react";

async function SlowReport() {
  // Demo: simulate a slow API response
  await new Promise((resolve) => setTimeout(resolve, 5000));

  return (
    <div>
      <h2>Sales Report</h2>
      <p>Total Sales: ₹50,000</p>
      <p>Report loaded successfully!</p>
    </div>
  );
}

export default function StreamingDemo() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Streaming Demo</h1>

      <h2>Dashboard Header</h2>
      <p>This part is ready immediately.</p>

      <h2>Inventory Summary</h2>
      <p>Inventory: 250 Items</p>

      <Suspense fallback={<p>Loading Sales Report...</p>}>
        <SlowReport />
      </Suspense>
    </div>
  );
}