import { headers } from "next/headers";

export default async function DynamicPage() {
  const requestHeaders = await headers();

  const userAgent = requestHeaders.get("user-agent");

  return (
    <div style={{ padding: "30px" }}>
      <h1>Dynamic Rendering</h1>

      <p>This page uses incoming request headers.</p>

      <p>User Agent: {userAgent}</p>
    </div>
  );
}