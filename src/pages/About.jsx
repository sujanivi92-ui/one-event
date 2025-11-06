import React from "react";
import aboutImage from "../assets/about-bg.jpg";
import decorImage from "../assets/decor2.jpg";
import offerImage from "../assets/offer.jpg";
import whoImage from "../assets/who.jpg"; // 🖼️ Your "Who We Are" image
import dreamImage from "../assets/dream.jpg"; // 🖼️ your imag

const About = () => {
  return (
    <div className="font-poppins">
      {/* ===== HERO SECTION ===== */}
      <section
        className="relative h-[80vh] w-full flex items-center justify-end bg-cover bg-center"
        style={{ backgroundImage: `url(${aboutImage})` }}
      >
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative z-10 text-white text-right pr-16 md:pr-32">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
            We bring <br />
            dream weddings <br />
            to life!
          </h1>
        </div>
      </section>

      {/* ===== IMAGE RIGHT SECTION ===== */}
      <section className="w-full bg-white py-20 flex justify-end items-center">
        <div className="w-full md:w-[50%] flex justify-center pr-10">
          <img
            src={decorImage}
            alt="Wedding Decor"
            className="w-[80%] md:w-[70%] rounded-lg shadow-md border border-gray-200"
          />
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">10,000</h2>
            <p className="text-gray-700 mt-1">Wedding Vendors</p>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">20,000</h2>
            <p className="text-gray-700 mt-1">Annual Weddings</p>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">1,000</h2>
            <p className="text-gray-700 mt-1">Wedding Venues</p>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">1.5 M</h2>
            <p className="text-gray-700 mt-1">Monthly Followers</p>
          </div>
        </div>
      </section>

      {/* ===== WHAT WE OFFER SECTION ===== */}
      <section className="bg-white py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left - Image */}
          <div className="flex-1 flex justify-center">
            <img
              src={offerImage}
              alt="What We Offer"
              className="rounded-lg shadow-md w-[90%] md:w-[85%]"
            />
          </div>

          {/* Right - Text */}
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
              What We Offer?
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
        </div>
      </section>

      {/* ===== WHO WE ARE SECTION ===== */}
      <section className="bg-white py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left - Text */}
          <div className="flex-1 order-2 md:order-1">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
              Who We Are?
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>

          {/* Right - Image */}
          <div className="flex-1 order-1 md:order-2 flex justify-center">
            <img
              src={whoImage}
              alt="Who We Are"
              className="rounded-lg shadow-md w-[90%] md:w-[85%]"
            />
          </div>
        </div>
      </section>
      <section className="bg-white py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto border border-gray-300 rounded-sm shadow-sm bg-[#F9F9F9] p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left side - Image */}
        <div className="flex-1 flex justify-center">
          <img
            src={dreamImage}
            alt="Dream Wedding"
            className="rounded-md shadow-md w-[90%] md:w-[80%] object-cover"
          />
        </div>

        {/* Right side - Text */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
            Your Dreams, Our Dreams...
          </h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            We love to hear from our precious users. For any feedback or queries
            simply write in to...
          </p>

          {/* Button */}
          <button className="bg-gray-300 text-gray-900 px-8 py-2 rounded-sm font-medium hover:bg-gray-400 transition">
            View
          </button>
        </div>
      </div>
    </section>
    </div>
  );
};

export default About;
