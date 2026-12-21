
"use client";

import { useEffect, useState } from "react";

export default function DynamicFetchPage() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getUser() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        if (!response.ok) {
          throw new Error("User not found");
        }

        const data = await response.json();

        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getUser();
  }, [userId]);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dynamic Data Fetching</h1>

      <select
        value={userId}
        onChange={(e) => setUserId(Number(e.target.value))}
      >
        <option value={1}>User 1</option>
        <option value={2}>User 2</option>
        <option value={3}>User 3</option>
        <option value={4}>User 4</option>
        <option value={5}>User 5</option>
      </select>

      {loading && <p>Loading user...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && user && (
        <div>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>Username: {user.username}</p>
          <p>City: {user.address.city}</p>
        </div>
      )}
    </div>
  );
}
