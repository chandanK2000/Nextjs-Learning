"use client";

import {
  useState,
  useOptimistic,
  useTransition,
} from "react";

import { saveLike } from "./actions";

export default function OptimisticUIPage() {
  // Actual state
  const [liked, setLiked] = useState(false);

  // Temporary optimistic state
  const [optimisticLiked, setOptimisticLiked] =
    useOptimistic(liked);

  // Pending status
  const [isPending, startTransition] = useTransition();

  async function handleLike() {
    startTransition(async () => {
      // 1. Immediately update the UI
      setOptimisticLiked(true);

      // 2. Send request to server
      const result = await saveLike();

      // 3. Update actual state after success
      if (result.success) {
        setLiked(true);
      }
    });
  }

  return (
    <div className="container mt-5">
      <div
        className="card shadow p-4 mx-auto text-center"
        style={{ maxWidth: "400px" }}
      >
        <h2 className="mb-4">Optimistic UI</h2>

        <h4>Like Button Example</h4>

        <button
          className={`btn mt-3 ${
            optimisticLiked
              ? "btn-danger"
              : "btn-outline-danger"
          }`}
          onClick={handleLike}
          disabled={isPending || liked}
        >
          {optimisticLiked ? "❤️ Liked" : "🤍 Like"}
        </button>

        {isPending && (
          <p className="text-info mt-3">
            Saving Like on Server...
          </p>
        )}
      </div>
    </div>
  );
}