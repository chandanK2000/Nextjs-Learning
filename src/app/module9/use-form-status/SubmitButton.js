"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="btn btn-primary w-100"
      disabled={pending}
    >
      {pending ? "Submitting..." : "Register Student"}
    </button>
  );
}