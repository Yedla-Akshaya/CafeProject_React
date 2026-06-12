import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="h-screen flex items-center justify-center text-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085')",
      }}
    >
      <div className="bg-black bg-opacity-50 p-10 rounded-lg text-white">
        <h1 className="text-6xl font-bold mb-4">
          Crafted Coffee,
          <br />
          Cozy Moments
        </h1>

        <p className="text-lg mb-6">
          Premium coffee, fresh pastries,
          and warm memories.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/menu/coffee"
            className="bg-yellow-600 px-6 py-3 rounded"
          >
            View Menu
          </Link>

          <a
            href="#reservation"
            className="border px-6 py-3 rounded"
          >
            Book Table
          </a>
        </div>
      </div>
    </section>
  );
}