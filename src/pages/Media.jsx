import React from "react";
import mediaBg from "../assets/love-bg.jpg"; // replace with your background image
import media1 from "../assets/media1.jpg"; // replace with your media images
import media2 from "../assets/media2.jpg";
import media3 from "../assets/media3.jpg";
import media4 from "../assets/media4.jpg";
import media5 from "../assets/media5.jpg";
import media6 from "../assets/media6.jpg";
import media7 from "../assets/media7.jpg";
import media8 from "../assets/media8.jpg";      
import media9 from "../assets/media9.jpg";
import balloonDecoration from "../assets/balloon-decoration.jpg"; // replace with your image

export default function Media() {
  return (
    <div className="font-poppins bg-white">
      {/* HERO SECTION */}
      <section
        className="relative h-[75vh] flex justify-end items-center bg-cover bg-center"
        style={{ backgroundImage: `url(${mediaBg})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>

        {/* Text Content (right-aligned) */}
        <div className="relative z-10 text-right pr-10 md:pr-20">
          <h1 className="text-3xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-lg">
            We bring <br />
            dream weddings <br />
            to life!
          </h1>
        </div>
      </section>
      {/* LATEST MEDIA SECTION */}
<section className="max-w-7xl mx-auto px-6 py-12 bg-white">
  {/* Section Header */}
  <div className="flex justify-between items-center mb-8">
    <h2 className="text-2xl font-semibold text-gray-900">Latest Media</h2>
    <a href="#" className="text-sm text-gray-600 hover:text-[#1A1363]">
      View All (100)
    </a>
  </div>

  {/* Media Cards Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {/* CARD 1 */}
    <div className="border rounded-sm overflow-hidden bg-gray-100 hover:shadow-md transition">
      <img
        src={media1}
        alt="Outdoor Venue"
        className="w-full h-58 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">Outdoor Venue</h3>
        <p className="text-sm text-gray-700">
          Latest updates for new venue, also
        </p>
        <p className="text-sm font-semibold text-right text-gray-800 mt-2 italic">
          Read More
        </p>
      </div>
    </div>

    {/* CARD 2 */}
    <div className="border rounded-sm overflow-hidden bg-gray-100 hover:shadow-md transition">
      <img
        src={media2}
        alt="Outdoor Venue"
        className="w-full h-58 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">Outdoor Venue</h3>
        <p className="text-sm text-gray-700">
          Latest updates for new venue, also
        </p>
        <p className="text-sm font-semibold text-right text-gray-800 mt-2 italic">
          Read More
        </p>
      </div>
    </div>

    {/* CARD 3 */}
    <div className="border rounded-sm overflow-hidden bg-gray-100 hover:shadow-md transition">
      <img
        src={media3}
        alt="Outdoor Venue"
        className="w-full h-58 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">Outdoor Venue</h3>
        <p className="text-sm text-gray-700">
          Latest updates for new venue, also
        </p>
        <p className="text-sm font-semibold text-right text-gray-800 mt-2 italic">
          Read More
        </p>
      </div>
    </div>

    {/* CARD 4 */}
    <div className="border rounded-sm overflow-hidden bg-gray-100 hover:shadow-md transition">
      <img
        src={media4}
        alt="Outdoor Venue"
        className="w-full h-58 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">Outdoor Venue</h3>
        <p className="text-sm text-gray-700">
          Latest updates for new venue, also
        </p>
        <p className="text-sm font-semibold text-right text-gray-800 mt-2 italic">
          Read More
        </p>
      </div>
    </div>

    {/* CARD 5 */}
    <div className="border rounded-sm overflow-hidden bg-gray-100 hover:shadow-md transition">
      <img
        src={media5}
        alt="Outdoor Venue"
        className="w-full h-58 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">Outdoor Venue</h3>
        <p className="text-sm text-gray-700">
          Latest updates for new venue, also
        </p>
        <p className="text-sm font-semibold text-right text-gray-800 mt-2 italic">
          Read More
        </p>
      </div>
    </div>

    {/* CARD 6 */}
    <div className="border rounded-sm overflow-hidden bg-gray-100 hover:shadow-md transition">
      <img
        src={media6}
        alt="Outdoor Venue"
        className="w-full h-58 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">Outdoor Venue</h3>
        <p className="text-sm text-gray-700">
          Latest updates for new venue, also
        </p>
        <p className="text-sm font-semibold text-right text-gray-800 mt-2 italic">
          Read More
        </p>
      </div>
    </div>
    {/* CARD 7 */}
    <div className="border rounded-sm overflow-hidden bg-gray-100 hover:shadow-md transition">
      <img
        src={media7 }
        alt="Outdoor Venue"
        className="w-full h-68 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">Outdoor Venue</h3>
        <p className="text-sm text-gray-700">
          Latest updates for new venue, also
        </p>
        <p className="text-sm font-semibold text-right text-gray-800 mt-2 italic">
          Read More
        </p>
      </div>
    </div>
    {/* CARD 8 */}
    <div className="border rounded-sm overflow-hidden bg-gray-100 hover:shadow-md transition">
      <img
        src={media8}
        alt="Outdoor Venue"
        className="w-full h-68 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">Outdoor Venue</h3>
        <p className="text-sm text-gray-700">
          Latest updates for new venue, also
        </p>
        <p className="text-sm font-semibold text-right text-gray-800 mt-2 italic">
          Read More
        </p>
      </div>
    </div>
    {/* CARD 9 */}
    <div className="border rounded-sm overflow-hidden bg-gray-100 hover:shadow-md transition">
      <img
        src={media9}
        alt="Outdoor Venue"
        className="w-full h-68 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">Outdoor Venue</h3>
        <p className="text-sm text-gray-700">
          Latest updates for new venue, also
        </p>
        <p className="text-sm font-semibold text-right text-gray-800 mt-2 italic">
          Read More
        </p>
      </div>
    </div>
 {/* PAGINATION SECTION */}
<div className="flex justify-center items-center w-screen mt-10">
  <div className="flex items-center justify-center space-x-2">
    {/* Previous Button */}
    <button
      className="px-3 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-200 transition"
      aria-label="Previous"
    >
      <i className="fa fa-angle-double-left"></i>
    </button>

    {/* Page Numbers */}
    <button className="px-3 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-200 transition">
      1
    </button>
    <button className="px-3 py-2 rounded border border-gray-300 bg-gray-800 text-white font-semibold hover:bg-gray-700 transition">
      2
    </button>
    <span className="px-2 text-gray-500">...</span>
    <button className="px-3 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-200 transition">
      20
    </button>

    {/* Next Button */}
    <button
      className="px-3 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-200 transition"
      aria-label="Next"
    >
      <i className="fa fa-angle-double-right"></i>
    </button>
  </div>
</div>
    </div>  
</section>  
{/* DREAM SECTION */}
<section className="max-w-7xl mx-auto px-6 py-12 bg-white">
  <div className="border border-gray-300 p-6 md:p-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-8 bg-gray-50 rounded">
    {/* Left Image */}
    <div className="flex-shrink-0 w-full md:w-1/2 flex justify-center">
      <img
        src={balloonDecoration} // 🖼️ replace with your image path
        alt="Wedding Decor"
        className="w-80 h-auto rounded-md object-cover shadow-md"
      />
    </div>

    {/* Right Text Section */}
    <div className="w-full md:w-1/2">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Your Dreams, Our Dreams...
      </h2>
      <p className="text-gray-700 text-base leading-relaxed mb-6">
        We love to hear from our precious users. For any feedback or queries
        simply write in to....
      </p>
      <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium px-8 py-2 rounded transition">
        View
      </button>
    </div>
  </div>
</section>


    </div>
  );
}
