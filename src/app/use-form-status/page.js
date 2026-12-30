

import { registerStudent } from "../module9/use-form-status/actions";
import SubmitButton from "../module9/use-form-status/SubmitButton";

export default function UseFormStatusPage() {
  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="mb-4">Student Registration</h2>

        <form action={registerStudent}>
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

          <SubmitButton />
        </form>
      </div>
    </div>
  );
}