"use client";

import { useState } from "react";

export default function ControlledForm() {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    alert(`Student Name: ${name}`);
  }

  return (
    <form onSubmit={handleSubmit} style={{margin:'10px'}}>
      <label>Student Name:</label>

      <input
        type="text"
        value={name}
        className="form-control w-25"

        onChange={(e)=>setName(e.target.value)}
      />

      <button type="submit" className="btn btn-primary my-2">Submit</button>

      <p>Entered Name: {name}</p>
    </form>
  );
}