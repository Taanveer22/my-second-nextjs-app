"use client";
import { useState } from "react";

export default function Home() {
  const [counter, setCounter] = useState(0);

  return (
    <section className="flex justify-center items-center h-full">
      <div className="stats shadow">
        <div className="stat">
          <div className="stat-title text-2xl font-medium">
            Increase counter
          </div>
          <div className="stat-value">{counter}</div>
          <div className="stat-desc">
            <button
              onClick={() => setCounter(counter + 1)}
              className="btn btn-info"
            >
              click here
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
