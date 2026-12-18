import { Suspense } from "react";

async function RecentOrders() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    {
      cache: "no-store",
    }
  );

  const orders = await response.json();

  return (
    <div>
      <h2>Recent Orders</h2>

      {orders.slice(0, 5).map((order) => (
        <p key={order.id}>{order.title}</p>
      ))}
    </div>
  );
}

export default function PartialRenderDemo() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>WMS Dashboard</h1>

      <header>
        <h2>Company Dashboard</h2>
      </header>

      <aside>
        <p>Dashboard | Inventory | Orders</p>
      </aside>

      <section>
        <h2>Inventory Summary</h2>
        <p>Total Inventory: 500 Items</p>
      </section>

      <Suspense fallback={<p>Loading Recent Orders...</p>}>
        <RecentOrders />
      </Suspense>
    </div>
  );
}