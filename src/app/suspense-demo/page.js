import { Suspense } from "react";

async function Users() {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return <h2>Users API: Data Loaded</h2>;
}

async function Products() {
  await new Promise((resolve) => setTimeout(resolve, 5000));

  return <h2>Products API: Data Loaded</h2>;
}

async function Orders() {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return <h2>Orders API: Data Loaded</h2>;
}

export default function SuspenseDemo() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>WMS Dashboard</h1>

      <Suspense fallback={<p>Loading Users...</p>}>
        <Users />
      </Suspense>

      <Suspense fallback={<p>Loading Products...</p>}>
        <Products />
      </Suspense>

      <Suspense fallback={<p>Loading Orders...</p>}>
        <Orders />
      </Suspense>
    </div>
  );
}