"use client";

import { useState } from "react";

export default function StudentCRUD() {
  // Initial student array
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul",
      email: "rahul@gmail.com",
      course: "React",
    },
    {
      id: 2,
      name: "Priya",
      email: "priya@gmail.com",
      course: "Next.js",
    },
    {
      id: 3,
      name: "Anawar",
      email: "anawar@gmail.com",
      course: "Anjular.js",
    },
  ]);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  // Edit state
  const [editId, setEditId] = useState(null);

  // Message state
  const [message, setMessage] = useState("");

  // CREATE and UPDATE
  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !course) {
      setMessage("Please fill all fields.");
      return;
    }

    if (!email.includes("@")) {
      setMessage("Please enter a valid email.");
      return;
    }

    if (editId !== null) {
      // UPDATE existing student
      setStudents(
        students.map((student) =>
          student.id === editId
            ? {
                ...student,
                name,
                email,
                course,
              }
            : student
        )
      );

      setMessage("Student updated successfully!");
      setEditId(null);
    } else {
      // CREATE new student
      const newStudent = {
        id: crypto.randomUUID(),
        name,
        email,
        course,
      };

      setStudents([...students, newStudent]);

      setMessage("Student added successfully!");
    }

    // Reset form
    setName("");
    setEmail("");
    setCourse("");
  }

  // EDIT
  function handleEdit(student) {
    setEditId(student.id);

    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);

    setMessage("");
  }

  // DELETE
  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    setStudents(
      students.filter((student) => student.id !== id)
    );

    setMessage("Student deleted successfully!");

    // Reset form if currently editing deleted student
    if (editId === id) {
      setEditId(null);
      setName("");
      setEmail("");
      setCourse("");
    }
  }

  // CANCEL EDIT
  function handleCancel() {
    setEditId(null);
    setName("");
    setEmail("");
    setCourse("");
    setMessage("");
  }

  return (
    <div className="container mt-5 mb-5">
      <h2 className="text-center mb-4">
        Student Management - CRUD
      </h2>

      {/* Student Form */}
      <div className="card shadow p-4 mb-4">
        <h4 className="mb-3">
          {editId !== null ? "Edit Student" : "Add Student"}
        </h4>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Student Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <select
            className="form-select mb-3"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">Select Course</option>
            <option value="React">React</option>
            <option value="Next.js">Next.js</option>
            <option value="Node.js">Node.js</option>
            <option value="Full Stack">Full Stack</option>
          </select>

          <button type="submit" className="btn btn-primary">
            {editId !== null ? "Update Student" : "Add Student"}
          </button>

          {editId !== null && (
            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </form>

        {message && (
          <div className="alert alert-info mt-3 mb-0">
            {message}
          </div>
        )}
      </div>

      {/* READ Student List */}
      <div className="card shadow p-4">
        <h4 className="mb-3">Student List</h4>

        <p>Total Students: {students.length}</p>

        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center">
                    No students found.
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>

                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}