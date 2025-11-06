import React from "react";
import supplierBg from "../assets/contact-bg.jpg"; // ← Replace with your image file
import weddingImage from "../assets/wedding-couple.jpg"; // ← Replace with your image file

export default function Supplier() {
  return (
    <div className="font-poppins bg-white">
      {/* HERO SECTION */}
      <section
        className="relative h-[70vh] flex flex-col justify-center items-center text-center bg-cover bg-center"
        style={{ backgroundImage: `url(${supplierBg})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>

        {/* Text Content */}
        <div className="relative z-10 px-6">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg leading-tight">
            We bring <br className="hidden md:block" /> dream weddings
            <br className="hidden md:block" /> to life!
          </h1>
        </div>
      </section>
      {/* CONTACT SECTION */}
<section className="max-w-7xl mx-auto py-16 px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12">
  {/* LEFT SIDE - Contact Form */}
  <div>
    <h2 className="text-3xl font-semibold mb-8 text-gray-900">Say Hello!</h2>

    <form className="space-y-5">
      {/* Full Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name
        </label>
        <input
          type="text"
          placeholder="Enter Name"
          className="w-full border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#1A1363]"
        />
      </div>

      {/* Contact Number */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Contact Number
        </label>
        <input
          type="text"
          placeholder="Contact Number"
          className="w-full border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#1A1363]"
        />
      </div>

      {/* Email Address */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Address
        </label>
        <input
          type="email"
          placeholder="Email Address"
          className="w-full border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#1A1363]"
        />
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Message
        </label>
        <textarea
          placeholder="Enter Your Message"
          rows="5"
          className="w-full border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#1A1363]"
        ></textarea>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-gray-300 hover:bg-[#1A1363] hover:text-white text-gray-700 font-medium rounded-md p-3 transition"
      >
        Submit
      </button>
    </form>
  </div>

  {/* RIGHT SIDE - Contact Information */}
  <div className="space-y-6 text-gray-800">
    <div>
      <h3 className="font-semibold text-lg">Vendors</h3>
      <p className="text-sm">
        If you are a registered vendor or a business looking to promote your brand on our portal, please send in your queries at{" "}
        <a href="mailto:vendors@comany.com" className="text-[#1A1363] underline">
          vendors@comany.com
        </a>
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-lg">Marketing Collaborations</h3>
      <p className="text-sm">
        For brand collaborations - sponsored content, social media activations etc., please write into{" "}
        <a href="mailto:partnerships@comany.com" className="text-[#1A1363] underline">
          partnerships@comany.com
        </a>
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-lg">Wedding Submissions</h3>
      <p className="text-sm">
        &lt;Company Name&gt; features weddings across cultures, styles and budgets. To submit your wedding, kindly email us 15–20 photos at{" "}
        <a href="mailto:submissions@comany.com" className="text-[#1A1363] underline">
          submissions@comany.com
        </a>
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-lg">Careers</h3>
      <p className="text-sm">
        We are a team of passionate young minds looking to reinvent the wedding space. Please check our careers page for current openings and email us at{" "}
        <a href="mailto:hr@comany.com" className="text-[#1A1363] underline">
          hr@comany.com
        </a>
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-lg">Customers</h3>
      <p className="text-sm">
        We love to hear from our precious users. For any feedback or queries simply write in to{" "}
        <a href="mailto:info@comany.com" className="text-[#1A1363] underline">
          info@comany.com
        </a>
      </p>
    </div>
  </div>
</section>
{/* INSPIRATION / FEEDBACK SECTION */}
<section className="max-w-6xl mx-auto my-16 border border-gray-300 bg-gray-50 rounded-sm p-8 flex flex-col md:flex-row items-center md:items-start shadow-sm">
  {/* Left Image */}
  <img
    src={weddingImage} // replace with your image
    alt="Wedding Inspiration"
    className="w-35 md:w-1/4 h-64 object-cover rounded-sm"
  />

  {/* Right Content */}
  <div className="md:ml-8 mt-6 md:mt-0 flex-1 text-left">
    <h2 className="text-xl font-semibold text-gray-900 mb-3">
      Your Dreams, Our Dreams...
    </h2>
    <p className="text-gray-700 text-base leading-relaxed mb-6">
      We love to hear from our precious users. For any feedback or queries simply write in to us.
    </p>

    <button className="px-8 py-2 bg-gray-300 hover:bg-[#1A1363] hover:text-white transition rounded font-medium">
      View More
    </button>
  </div>
</section>


    </div>
  );
}
