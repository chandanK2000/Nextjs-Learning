
'use client';
import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "80px 20px" }}>
      <h1 style={{ fontSize: "60px", color: "#2563eb" }}>
        404
      </h1>

      <h2>Page Not Found</h2>

      <p>Sorry, the page you are looking for does not exist.</p>

      <Link href="/">
        Go Back Home
      </Link>
    </div>
  );
}
