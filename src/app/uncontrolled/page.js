"use client";

import { useRef } from "react";

export default function UncontrolledForm() {
  const nameRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();

    const name = nameRef.current.value;

    console.log(name);

    alert(`Student Name: ${name}`);
  }

  return (
    <form onSubmit={handleSubmit} className="m-4">
      <label>Student Name:</label>

      <input
        type="text"
        ref={nameRef}
        defaultValue=""
      />

      <button type="submit">Submit</button>
    </form>
  );
}