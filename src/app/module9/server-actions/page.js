import { registerStudent } from "@/app/server-actions/actions";

export default function ServerActionsPage() {
  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="mb-4 text-center">Student Registration</h2>

        <form action={registerStudent}>
          <div className="mb-3">
            <label className="form-label">Student Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Age</label>
            <input
              type="number"
              name="age"
              className="form-control"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Register Student
          </button>
        </form>
      </div>
    </div>
  );
}