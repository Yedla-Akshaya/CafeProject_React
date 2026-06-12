import { useRef, useState } from "react";

export default function Newsletter() {
  const emailRef = useRef();
  const [message, setMessage] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !emailRef.current.value
    ) {
      setMessage(
        "Enter your email"
      );
      return;
    }

    setMessage(
      "Subscribed Successfully!"
    );

    emailRef.current.value = "";
  };

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">
          Join Our Newsletter
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex gap-2"
        >
          <input
            ref={emailRef}
            type="email"
            placeholder="Email"
            className="flex-1 border p-3"
          />

          <button className="bg-black text-white px-6">
            Subscribe
          </button>
        </form>

        <p className="mt-4 text-green-600">
          {message}
        </p>
      </div>
    </section>
  );
}