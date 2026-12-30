"use client";

import { useActionState } from "react";
import { registerStudent } from "../module9/use-action-state/actions";

const initialState = {
  success: false,
  message: "",
};

export default function UseActionStatePage() {
  const [state, formAction, isPending] = useActionState(
    registerStudent,
    initialState
  );

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="text-center mb-4">Student Registration</h2>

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

          <input
            type="number"
            name="age"
            className="form-control mb-3"
            placeholder="Age"
            required
          />

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isPending}
          >
            {isPending ? "Submitting..." : "Register Student"}
          </button>
        </form>

        {state.message && (
          <div
            className={`alert mt-3 ${
              state.success ? "alert-success" : "alert-danger"
            }`}
          >
            {state.message}
          </div>
        )}
      </div>
    </div>
  );
}