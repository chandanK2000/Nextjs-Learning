
"use client";

import { useEffect, useState } from "react";
import styles from "./Users.module.css";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getUsers() {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await response.json();

      console.log("Users data:", data);

      setUsers(data);
    } catch (error) {
      console.log("API Error:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getUsers();
  }, []);

  if (loading) {
    return <h2>Loading Users...</h2>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Users Dashboard</h1>
        <p>Manage and explore all registered users.</p>
      </div>

      <div className={styles.userGrid}>
        {users.map((user) => (
          <div className={styles.userCard} key={user.id}>
            <div className={styles.avatar}>
              {user.name.charAt(0)}
            </div>

            <h3>{user.name}</h3>

            <p className={styles.email}>
              {user.email}
            </p>

            <div className={styles.details}>
              <p>📍 {user.address.city}</p>
              <p>🏢 {user.company.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UsersPage;
