"use client";

import { useState } from "react";

export default function FormSubmission() {
  const [student, setStudent] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const studentData = {
      name: formData.get("name"),
      email: formData.get("email"),
      age: formData.get("age"),
      course: formData.get("course"),
    };

    setStudent(studentData);
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="text-center mb-4">Student Registration</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Student Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Age</label>
            <input
              type="number"
              name="age"
              className="form-control"
              placeholder="Enter your age"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Course</label>
            <select name="course" className="form-select" required>
              <option value="">Select Course</option>
              <option value="React">React</option>
              <option value="Next.js">Next.js</option>
              <option value="Node.js">Node.js</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Submit
          </button>
        </form>

        {student && (
          <div className="alert alert-success mt-4">
            <h5>Form Submitted Successfully!</h5>
            <p>Name: {student.name}</p>
            <p>Email: {student.email}</p>
            <p>Age: {student.age}</p>
            <p>Course: {student.course}</p>
          </div>
        )}
      </div>
    </div>
  );
}