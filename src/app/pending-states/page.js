"use client";

import { useActionState } from "react";
import { registerStudent } from "../module9/pending-states/actions";

export default function PendingStatesPage() {
  const [state, formAction, isPending] = useActionState(
    registerStudent,
    { success: false, message: "" }
  );

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="mb-4">Student Registration</h2>

        <form action={formAction}>
          <input
            type="text"
            name="name"
            className="form-control mb-3"
            placeholder="Student Name"
            required
          />

          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Email"
            required
          />

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isPending}
          >
            {isPending ? "Registering..." : "Register Student"}
          </button>
        </form>

        {isPending && (
          <p className="text-info mt-3">
            Please wait, registration is processing...
          </p>
        )}

        {state.message && (
          <div className="alert alert-success mt-3">
            {state.message}
          </div>
        )}
      </div>
    </div>
  );
}