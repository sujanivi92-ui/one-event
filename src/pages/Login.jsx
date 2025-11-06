import React from "react";
import loginimage from "../assets/login-image.jpg";

const Login = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* ===== LEFT SIDE IMAGE SECTION ===== */}
      <div className="relative w-full md:w-1/2 h-96 md:h-screen">
        <img
          src={loginimage}
          alt="Wedding Decoration"
          className="absolute inset-0 w-full h-full object-cover filter grayscale"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center p-8">
          <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight mb-3">
            We bring <br /> dream weddings <br /> to life!
          </h1>
          <p className="text-gray-200 text-lg font-medium">
            Where Tranquility Meets Transformation.
          </p>
        </div>
      </div>

      {/* ===== RIGHT SIDE LOGIN FORM ===== */}
      <div className="w-full md:w-1/2 bg-gray-800 text-gray-200 flex items-center justify-center">
        <div className="max-w-md w-full p-8">
          <h2 className="text-2xl font-semibold text-white mb-4">Login</h2>
          <p className="text-gray-400 text-sm mb-8">
            Welcome back, we are glad you’re feeling beautiful today.
            <br />
            Login to continue
          </p>

          {/* Login Form */}
          <form className="space-y-5">
            <div>
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>

            {/* Remember Me */}
            <div className="flex items-center space-x-2 text-gray-400">
              <input type="checkbox" id="remember" className="accent-pink-500" />
              <label htmlFor="remember" className="text-sm">
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-white text-gray-800 font-semibold py-3 rounded hover:bg-gray-200 transition"
            >
              Login
            </button>

            {/* Register Link */}
            <p className="text-sm text-gray-300 text-center mt-4">
              Already have an account?{" "}
              <a
                href="#"
                className="text-blue-400 hover:underline font-medium"
              >
                Register
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
