import { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = () => {
    // Remove previous error
    setError("");

    // Empty validation
    if (email.trim() === "") {
      setError("Please enter your email address.");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Success
    setShowPopup(true);
    setEmail("");
  };

  return (
    <>
      <section className="py-24 bg-[#2B1B17]">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold text-white">
            Join Our Chocolate Club
          </h2>

          <p className="text-gray-300 mt-5 text-lg">
            Be the first to know about new collections, festive gift boxes,
            exclusive offers, and handcrafted luxury chocolates.
          </p>

          <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full md:w-96 px-6 py-4 rounded-full outline-none text-white"
            />

            <button
              onClick={handleSubscribe}
              className="bg-yellow-500 hover:bg-yellow-400 px-8 py-4 rounded-full font-semibold text-black transition"
            >
              Subscribe
            </button>

          </div>

          {error && (
            <p className="text-red-400 mt-4">
              {error}
            </p>
          )}

        </div>
      </section>

      {/* Popup */}

      {showPopup && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

          <div className="bg-white rounded-3xl p-8 w-[420px] text-center">

            <div className="text-6xl mb-4">
              🍫
            </div>

            <h2 className="text-3xl font-bold text-[#2B1B17]">
              Subscription Successful!
            </h2>

            <p className="mt-4 text-gray-600">
              Thank you for subscribing to the Veloura Chocolate Club.
            </p>

            <button
              onClick={() => setShowPopup(false)}
              className="mt-8 w-full bg-[#2B1B17] text-white py-3 rounded-full hover:bg-[#4E342E]"
            >
              Close
            </button>

          </div>

        </div>
      )}
    </>
  );
}

export default Newsletter;