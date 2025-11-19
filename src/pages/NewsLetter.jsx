import React, { useState } from "react";
import battle from "../assets/battleffff.jpg";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (!email || !email.includes("@")) return;

    if (subscribed) {
      toast.error("You have unsubscribed!");
      setSubscribed(false);
    } else {
      toast.success("Subscribed successfully!");
      setSubscribed(true);
    }
  };

  return (
    <div
      className="relative w-full mt-10 rounded-lg h-[400px] flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: `url(${battle})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 space-y-4 max-w-lg px-5">
        <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
          Join Our Gaming Newsletter
        </h2>
        <p className="text-gray-200">
          Get updates about new indie games every week!
        </p>

        {/* Email input and button */}
        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full sm:flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 text-black"
          />
          <button
            onClick={handleSubscribe}
            disabled={!email || !email.includes("@")}
            className={`px-6 py-3 rounded-lg text-lg font-semibold transition-colors duration-300 ${
              !email || !email.includes("@")
                ? "bg-gray-500 cursor-not-allowed"
                : subscribed
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-[#FF004D] hover:bg-amber-600"
            }`}
          >
            {subscribed ? "Unsubscribe" : "Subscribe"}
          </button>
        </div>
      </div>

      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
};

export default NewsLetter;
