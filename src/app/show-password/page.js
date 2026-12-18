"use client";

import { useState } from "react";

export default function ShowPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [text, setText] = useState("");
  const [dark, setDark] = useState("");

  return (
    <div style={{ padding: "30px" }}>
      <h1>Show / Hide Password</h1>

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter password"
        className="form-control w-25 my-2"
      />

      <button
        className="btn btn-primary"
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? "Hide Password" : "Show Password"}
      </button>

      <div style={{ padding: "30px" }}>
        <h1>Character Counter</h1>

        <textarea
          placeholder="Type something here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
        />

        <h3>Characters: {text.length}</h3>
        <p>{text}</p>

        <button onClick={() => setText("")} className="buttons">
          Clear Text
        </button>
      </div>

      <hr />
      <div
        style={{
          backgroundColor: dark ? "#222" : "#fff",
          color: dark ? "#fff" : "#222",
          minHeight: "20vh",
          padding: "10px",
          borderRadius:"10px"
        }}
      >
        <h1>Dark Mode Example</h1>

        <p>Current Theme: {dark ? "Dark Mode" : "Light Mode"}</p>

        <button onClick={() => setDark(!dark)} className="buttons">
          {dark ? "Switch to Light" : "Switch to Dark"}
        </button>
      </div>
    </div>
  );
}
