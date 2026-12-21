
"use client";

import { useEffect, useState } from "react";
import styles from "./Pagination.module.css";

export default function PaginationPage() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const limit = 10;

  useEffect(() => {
    async function getPosts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await response.json();

        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getPosts();
  }, [page]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Posts Pagination</h1>
        <p>Explore posts page by page</p>
      </header>

      <div className={styles.info}>
        <h3>Page {page}</h3>
        <p>Showing {posts.length} posts</p>
      </div>

      {loading && <h2>Loading posts...</h2>}

      {error && <p className={styles.error}>{error}</p>}

      {!loading && !error && (
        <div className={styles.grid}>
          {posts.map((post) => (
            <div className={styles.card} key={post.id}>
              <span>Post #{post.id}</span>

              <h3>{post.title}</h3>

              <p>{post.body}</p>
            </div>
          ))}
        </div>
      )}

      <div className={styles.pagination}>
        <button
          disabled={page === 1 || loading}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span>Page {page} of 10</span>

        <button
          disabled={page === 10 || loading}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
