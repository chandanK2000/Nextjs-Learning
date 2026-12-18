
"use client";

import { useState, useEffect } from "react";

export default function EffectDemoPage() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Hello");

  // 1. No dependency array
  useEffect(() => {
    console.log("Effect 1: Runs after every render");
  });

  // 2. Empty dependency array
  useEffect(() => {
    console.log("Effect 2: Runs on initial mount");
  }, []);

  // 3. Count dependency
  useEffect(() => {
    console.log("Effect 3: Runs when count changes");
  }, [count]);

  return (
    <div style={{ padding: "30px" }}>
      <h1>useEffect Dependencies Demo</h1>

      <h2>Count: {count}</h2>

      <button  className='buttons' onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <hr />

      <h2>{message}</h2>

      <button className="buttons"
        onClick={() => setMessage("Welcome to Next.js")}
      >
        Change Message
      </button>
    </div>
  );
}
