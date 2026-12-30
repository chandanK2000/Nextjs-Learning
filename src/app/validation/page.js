
"use client";

import { useState } from "react";

export default function StudentValidation() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Student name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!age) {
      newErrors.age = "Age is required";
    } else if (Number(age) < 18 || Number(age) > 100) {
      newErrors.age = "Age must be between 18 and 100";
    }

    if (!course) {
      newErrors.course = "Please select a course";
    }

    setErrors(newErrors);
    setSuccess("");

    if (Object.keys(newErrors).length === 0) {
      setSuccess("Student added successfully!");

      console.log({
        name,
        email,
        age,
        course,
      });
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">

          <div className="card shadow border-0 rounded-4">
            <div className="card-header bg-primary text-white text-center py-4 rounded-top-4">
              <h3 className="mb-1">Student Registration</h3>
              <p className="mb-0 small">
                Enter student details below
              </p>
            </div>

            <div className="card-body p-4 p-md-5">

              {success && (
                <div className="alert alert-success" role="alert">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>

                {/* Student Name */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label fw-semibold">
                    Student Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    className={`form-control ${
                      errors.name ? "is-invalid" : ""
                    }`}
                    placeholder="Enter student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />

                  {errors.name && (
                    <div className="invalid-feedback">
                      {errors.name}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    className={`form-control ${
                      errors.email ? "is-invalid" : ""
                    }`}
                    placeholder="example@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  {errors.email && (
                    <div className="invalid-feedback">
                      {errors.email}
                    </div>
                  )}
                </div>

                {/* Age */}
                <div className="mb-3">
                  <label htmlFor="age" className="form-label fw-semibold">
                    Age
                  </label>

                  <input
                    id="age"
                    type="number"
                    className={`form-control ${
                      errors.age ? "is-invalid" : ""
                    }`}
                    placeholder="Enter student age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />

                  {errors.age && (
                    <div className="invalid-feedback">
                      {errors.age}
                    </div>
                  )}
                </div>

                {/* Course */}
                <div className="mb-4">
                  <label htmlFor="course" className="form-label fw-semibold">
                    Select Course
                  </label>

                  <select
                    id="course"
                    className={`form-select ${
                      errors.course ? "is-invalid" : ""
                    }`}
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                  >
                    <option value="">Choose a course</option>
                    <option value="React">React</option>
                    <option value="Next.js">Next.js</option>
                    <option value="Node.js">Node.js</option>
                  </select>

                  {errors.course && (
                    <div className="invalid-feedback">
                      {errors.course}
                    </div>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 fw-semibold"
                >
                  Add Student
                </button>

              </form>
            </div>
          </div>

          <p className="text-center text-muted small mt-3">
            Student Management System | Next.js Module 9
          </p>

        </div>
      </div>
    </div>
  );
}
