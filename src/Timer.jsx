import React, { useState, useEffect } from "react";
import "./Timer.css";
export default function Timer() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [snaps, setSnaps] = useState([]);
  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600)
      .toString()
      .padStart(2, "0");
    const mins = Math.floor((seconds % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };
  const start = () => setRunning(true);
  const stop = () => setRunning(false);
  const reset = () => {
    setRunning(false);
    setTime(0);
    setSnaps([]);
  };
  const snapshot = () => setSnaps([...snaps, formatTime(time)]);
  return (
    <div className="main">
      <h1>Timer (HH:MM:SS)</h1>
      <h2>{formatTime(time)}</h2>
      <div className="btn">
        <button onClick={start}>Start</button>
        <button onClick={stop}>Stop</button>
        <button onClick={reset}>Reset</button>
        <button onClick={snapshot}>Snapshot</button>
      </div>
      {snaps.length > 0 && (
        <div>
          <h3>Snapshots:</h3>
          <ul>
            {snaps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
