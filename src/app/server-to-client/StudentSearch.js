
"use client";

import { useState } from "react";

export default function StudentSearch({ students }) {

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ marginTop: "20px" }}>

      <h2>Student List</h2>

      <input
        type="text"
        placeholder="Search student name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          marginBottom: "20px",
          width: "250px"
        }}
      />

      {filteredStudents.map((student) => (
        <div
          key={student.id}
          style={{
            padding: "15px",
            border: "1px solid gray",
            marginBottom: "10px"
          }}
        >
          <h3>{student.name}</h3>
          <p>Course: {student.course}</p>
          <p>City: {student.city}</p>
        </div>
      ))}

    </div>
  );
}
