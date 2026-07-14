import { useState } from "react";
import "./App.css";

export default function App() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");

  const checkParity = () => {
    // Empty or invalid input
    if (number.trim() === "" || isNaN(number)) {
      setMessage("Not a valid number!");
      return;
    }

    const value = Number(number);

    if (value % 2 === 0) {
      setMessage(`The number ${value} is even!`);
    } else {
      setMessage(`Oops, ${value} is odd!`);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Even/Odd Checker</h1>

        <p>Enter a number to find whether it's even or odd.</p>

        <input
          type="text"
          name="number"
          placeholder="Enter a number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />

        <button onClick={checkParity}>
          Check
        </button>

        {message && (
          <div className="result">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}