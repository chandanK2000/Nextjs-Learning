
"use client";

import { useState } from "react";
import styles from './usestate.module.css'

export default function UseStatePage() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "30px" }}>
      <h1>useState Example</h1>

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)} className={styles.buttons}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)} className={styles.buttons}>
        Decrease
      </button>

      <button onClick={() => setCount(0)} className={styles.buttons}>
        Reset
      </button>
    </div>
  );
}
