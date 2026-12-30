"use client";
import { useState } from "react";
export function Booking() {
  const [choice, pick] = useState("B3"),
    [reserved, book] = useState<string[]>([]),
    [result, report] = useState("");
  function checkout(conflict: boolean) {
    if (!choice) return;
    book([...reserved, choice]);
    report(
      conflict
        ? "Another buyer booked " +
            choice +
            " first. Your checkout stopped. Pick a different seat."
        : "Seat " + choice + " reserved in this example.",
    );
    pick("");
  }
  return (
    <section
      className="booking"
      aria-label="Interactive seat selection illustration"
    >
      <small>Seat simulator · Local example</small>
      <div className="screen">Stage</div>
      <div className="seats">
        {["A", "B", "C"].flatMap((row) =>
          [1, 2, 3, 4, 5, 6].map((n) => {
            const seat = row + n,
              taken =
                reserved.includes(seat) ||
                ["A2", "A3", "B6", "C1"].includes(seat);
            return (
              <button
                key={seat}
                disabled={taken}
                aria-label={seat + (taken ? " unavailable" : "")}
                aria-pressed={seat === choice}
                onClick={() => {
                  pick(seat);
                  report("");
                }}
              >
                {seat}
              </button>
            );
          }),
        )}
      </div>
      <div className="actions">
        <button
          className="btn"
          disabled={!choice}
          onClick={() => checkout(false)}
        >
          Reserve {choice}
        </button>
        <button
          className="line"
          disabled={!choice}
          onClick={() => checkout(true)}
        >
          Simulate conflict
        </button>
        <button
          onClick={() => {
            book([]);
            pick("B3");
            report("");
          }}
        >
          Reset
        </button>
      </div>
      <p role="status">
        {result ||
          "Choose a seat, then reserve it or let another buyer get there first."}
      </p>
    </section>
  );
}
