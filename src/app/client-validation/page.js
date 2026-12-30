
"use client";

import { useState } from "react";

export default function ClientValidation() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    setSuccess("Student form submitted successfully!");

    console.log({
      name,
      email,
      age,
      course,
    });
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">

          <div className="card shadow border-0 rounded-4">
            <div className="card-header bg-primary text-white text-center py-4">
              <h3 className="mb-1">Student Registration</h3>
              <p className="mb-0 small">
                Client-side Validation
              </p>
            </div>

            <div className="card-body p-4">

              {success && (
                <div className="alert alert-success">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Student Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter student name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSuccess("");
                    }}
                    required
                    minLength={3}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="example@gmail.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSuccess("");
                    }}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Age
                  </label>

                  <input
                    type="number"
                    className="form-control"
                    placeholder="Enter age"
                    value={age}
                    onChange={(e) => {
                      setAge(e.target.value);
                      setSuccess("");
                    }}
                    required
                    min={18}
                    max={100}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Course
                  </label>

                  <select
                    className="form-select"
                    value={course}
                    onChange={(e) => {
                      setCourse(e.target.value);
                      setSuccess("");
                    }}
                    required
                  >
                    <option value="">Select Course</option>
                    <option value="React">React</option>
                    <option value="Next.js">Next.js</option>
                    <option value="Node.js">Node.js</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Add Student
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
