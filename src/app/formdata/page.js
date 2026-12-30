import { registerStudent } from "../module9/formdata/actions";

export default function FormDataPage() {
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

          <select name="course" className="form-select mb-3" required>
            <option value="">Select Course</option>
            <option value="React">React</option>
            <option value="Next.js">Next.js</option>
          </select>

          <button type="submit" className="btn btn-primary w-100">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}