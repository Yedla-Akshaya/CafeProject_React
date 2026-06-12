import { useState } from "react";

export default function ReservationForm() {
  const [submitted, setSubmitted] =
    useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="reservation"
      className="py-20 px-6"
    >
      <div className="max-w-xl mx-auto bg-white shadow p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">
          Reserve a Table
        </h2>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              type="text"
              placeholder="Name"
              className="w-full border p-3"
              required
            />

            <input
              type="date"
              className="w-full border p-3"
              required
            />

            <input
              type="time"
              className="w-full border p-3"
              required
            />

            <input
              type="number"
              placeholder="Guests"
              className="w-full border p-3"
              required
            />

            <button className="w-full bg-black text-white py-3 rounded">
              Book Now
            </button>
          </form>
        ) : (
          <h3 className="text-green-600 text-xl">
            Reservation Confirmed!
          </h3>
        )}
      </div>
    </section>
  );
}