
import styles from "./SequentialFetch.module.css";

async function SequentialFetchPage() {
  // API 1: Get user
  const userResponse = await fetch(
    "https://jsonplaceholder.typicode.com/users/1"
  );

  const user = await userResponse.json();

  // API 2: Get posts using user ID
  const postsResponse = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${user.id}`
  );

  const posts = await postsResponse.json();

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <h1>Sequential Data Fetching</h1>
        <p>
          First fetch the user, then fetch their posts
          using the user ID.
        </p>
      </div>

      {/* User Profile */}
      <section className={styles.profileSection}>
        <h2>User Details</h2>

        <div className={styles.profileCard}>
          <div className={styles.avatar}>
            {user.name.charAt(0)}
          </div>

          <div className={styles.userInfo}>
            <h3>{user.name}</h3>
            <p>✉️ {user.email}</p>
            <p>📍 {user.address.city}</p>
            <p>🏢 {user.company.name}</p>
          </div>
        </div>
      </section>

      {/* User Posts */}
      <section className={styles.postsSection}>
        <div className={styles.postsHeader}>
          <h2>User Posts</h2>
          <span>{posts.length} Posts</span>
        </div>

        <div className={styles.postsGrid}>
          {posts.map((post, index) => (
            <div className={styles.postCard} key={post.id}>
              <div className={styles.postNumber}>
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3>{post.title}</h3>

              <p>{post.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default SequentialFetchPage;
