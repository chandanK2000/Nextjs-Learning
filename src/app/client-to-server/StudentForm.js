
"use client";

import { useActionState } from "react";
import { registerStudent } from "./actions";

export default function StudentForm() {

  const [state, formAction, isPending] = useActionState(
    registerStudent,
    { message: "" }
  );

  return (
    <div style={{ padding: "20px" }}>

      <h2>Student Registration</h2>

      <form action={formAction}>

        <input
          type="text"
          name="name"
          placeholder="Enter student name"
          required
        />

        <br /><br />

        <input
          type="text"
          name="course"
          placeholder="Enter course"
          required
        />

        <br /><br />

        <button type="submit" disabled={isPending}>
          {isPending ? "Submitting..." : "Register Student"}
        </button>

      </form>

      <p>{state.message}</p>

    </div>
  );
}
