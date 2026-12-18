
"use client";

import { useState } from "react";

export default function EventDemoPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // Click Event
  function handleClick() {
    alert("Button Clicked!");
  }

  // Change Event
  function handleChange(e) {
    setName(e.target.value);
  }

  // Submit Event
  function handleSubmit(e) {
    e.preventDefault();
    setMessage(`Hello ${name}! Form Submitted Successfully.`);
  }

  // Mouse Event
  function handleMouseOver() {
    setMessage("Mouse is over the heading!");
  }

  // Keyboard Event
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      setMessage("Enter key pressed!");
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>React Event Handling</h1>

      {/* Click Event */}
      <button onClick={handleClick}>
        Click Me
      </button>

      <hr />

      {/* Change Event */}
      <input
        type="text"
        placeholder="Enter your name"
        onChange={handleChange}
      />

      <h2>Hello {name}</h2>

      <hr />

      {/* Submit Event */}
      <form onSubmit={handleSubmit}>
        <button type="submit">
          Submit Form
        </button>
      </form>

      <hr />

      {/* Mouse Event */}
      <h2 onMouseOver={handleMouseOver}>
        Move Mouse Over This Heading
      </h2>

      <hr />

      {/* Keyboard Event */}
      <input
        type="text"
        placeholder="Press Enter key"
        onKeyDown={handleKeyDown}
      />

      <hr />

      <h3>Event Message: {message}</h3>
    </div>
  );
}
