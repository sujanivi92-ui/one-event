import React from "react";
import signupimage from "../assets/signup-image.jpg";

const Register = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* ===== LEFT SIDE IMAGE SECTION ===== */}
      <div className="relative w-full md:w-1/2 h-96 md:h-screen">
        <img
          src={signupimage}
          alt="Wedding Couple"
          className="absolute inset-0 w-full h-full object-cover filter grayscale"
        />
        {/* Multicolor Gradient Text Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-20 flex flex-col justify-center items-center text-center px-8">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-snug text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 drop-shadow-md">
            We bring <br /> dream weddings <br /> to life!
          </h1>
        </div>
      </div>

      {/* ===== RIGHT SIDE SIGN UP FORM ===== */}
      <div className="w-full md:w-1/2 bg-gray-100 text-gray-800 flex items-center justify-center">
        <div className="max-w-md w-full p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Sign Up</h2>
          <p className="text-sm text-gray-600 mb-8">
            Welcome to One Event — where your journey to the perfect wedding
            begins.
          </p>

          {/* Sign Up Form */}
          <form className="space-y-5">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded bg-transparent border border-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 rounded bg-transparent border border-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 rounded bg-transparent border border-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-pink-500 text-white font-semibold py-3 rounded hover:bg-pink-600 transition"
            >
              Sign Up
            </button>

            {/* Login Link */}
            <p className="text-sm text-gray-700 text-center mt-4">
              Already have an account?{" "}
              <a
                href="/login"
                className="text-blue-600 font-semibold hover:underline"
              >
                Login
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
