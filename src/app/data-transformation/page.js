
"use client";

import { useEffect, useState } from "react";

export default function DataTransformationPage() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    async function getEmployees() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await response.json();

      const transformedData = data.map((user) => ({
        id: user.id,
        fullName: user.name,
        email: user.email.toLowerCase(),
        city: user.address.city,
        displayName: `${user.name} - ${user.address.city}`,
      }));

      setEmployees(transformedData);
    }

    getEmployees();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Transformed Employee Data</h1>

      {employees.map((employee) => (
        <div
          key={employee.id}
          style={{
            padding: "20px",
            marginBottom: "15px",
            background: "#f1f5f9",
            borderRadius: "10px",
          }}
        >
          <h2>{employee.fullName}</h2>

          <p>Email: {employee.email}</p>

          <p>City: {employee.city}</p>

          <h4>{employee.displayName}</h4>
        </div>
      ))}
    </div>
  );
}
