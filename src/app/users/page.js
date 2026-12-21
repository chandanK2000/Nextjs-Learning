
import styles from "./Users.module.css";

async function UsersPage() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const users = await response.json();

//   console.log("users data",users);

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
            <p className={styles.email}>{user.email}</p>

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
