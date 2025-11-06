import React from "react";
import bgImage from "../assets/wedding-bg.jpg";
import CategoryCarousel from "../components/CategoryCarousel";
import ReviewCarousel from "../components/ReviewCarousel";

// images
import img1 from "../assets/destination.jpg";
import img2 from "../assets/honeymoon.jpg";
import img3 from "../assets/videographer.jpg";
import img4 from "../assets/celebrant.jpg";
import img5 from "../assets/makeup.jpg";
import img6 from "../assets/venue.jpg";
import img7 from "../assets/decorators.jpg";
import img8 from "../assets/videographer.jpg";
import img9 from "../assets/wedding-photo.jpg"; // <-- Image for the new card section
//future video images
import video1 from "../assets/video1.jpg";
import video2 from "../assets/video2.jpg";
import video3 from "../assets/video3.jpg";
import video4 from "../assets/video4.jpg";
import video5 from "../assets/video5.jpg";
import video6 from "../assets/video6.jpg";
import video7 from "../assets/video7.jpg";
import video8 from "../assets/video8.jpg";



export default function Home() {
  const categories = [
    { title: "DESTINATION WEDDINGS", image: img1 },
    { title: "HONEYMOON & TRAVEL WEDDING", image: img2 },
    { title: "VIDEOGRAPHERS WEDDING", image: img3 },
    { title: "CELEBRANT", image: img4 },
    { title: "FLORAL DECOR", image: img7 },
    { title: "PHOTOGRAPHERS", image: img8 },
  ];

  const venues = [
    { title: "CELEBRANT", image: img4 },
    { title: "MAKEUP ARTIST", image: img5 },
    { title: "WEDDING VENUE", image: img6 },
    { title: "DECORATORS", image: img7 },
    { title: "PHOTOGRAPHERS", image: img8 },
  ];

  return (
    <div className="font-poppins bg-white">
      {/* ================= HERO SECTION ================= */}
      <section
        className="relative h-[70vh] flex flex-col justify-center items-center text-center bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 w-full max-w-3xl px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-8 drop-shadow-lg">
            Your Wedding, Your Way.
          </h1>
        </div>
      </section>

      {/* ================= SECTION 1: BROWSE BY CATEGORY ================= */}
      <section className="max-w-7xl mx-auto px-6 py-12 bg-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-black">
            Browse By Category
          </h2>
          <a href="#" className="text-gray-600 text-sm hover:text-[#1A1363]">
            View All (10)
          </a>
        </div>
        <CategoryCarousel items={categories} />
      </section>

      {/* ================= SECTION 2: POPULAR VENUE ================= */}
      <section className="max-w-7xl mx-auto px-6 pb-16 bg-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-black">
            Popular Venue
          </h2>
          <a href="#" className="text-gray-600 text-sm hover:text-[#1A1363]">
            View All (1000)
          </a>
        </div>
        <CategoryCarousel items={venues} />
      </section>

      {/* ================= SECTION 3: FEATURED PHOTOGRAPHY ================= */}
      <section className="max-w-5xl mx-auto mb-16 border border-gray-300 bg-white rounded-sm p-6 flex flex-col md:flex-row items-center md:items-start shadow-sm">
        {/* Left Image */}
        <img
          src={img9}
          alt="Wedding Photography"
          className="w-full md:w-1/3 h-56 object-cover rounded-sm"
        />

        {/* Right Text Content */}
        <div className="md:ml-6 mt-4 md:mt-0 flex-1">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Yours Dreams, Our Dreams...
          </h2>
          <p className="text-gray-700 text-base leading-relaxed mb-4">
            The "best" wedding photography style is subjective and depends on
            the couple's preferences.
          </p>

          <button className="px-6 py-2 bg-gray-300 hover:bg-[#1A1363] hover:text-white transition rounded">
            View
          </button>
        </div>
      </section>
      {/* ================= SECTION 4: FEATURED VIDEOS ================= */}
<section className="max-w-7xl mx-auto px-6 py-12 bg-white">
  <div className="flex justify-between items-center mb-6">
    <h2 className="text-xl md:text-2xl font-semibold text-black">
      Featured Videos
    </h2>
    <a href="#" className="text-gray-600 text-sm hover:text-[#1A1363]">
      View All (50)
    </a>
  </div>

  {/* Grid layout for videos */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {/* Card 1 */}
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <img
        src={video1}
        alt="Wedding Video"
        className="w-full h-48 object-cover"
      />
      <p className="p-3 text-center font-medium text-gray-800">
        Wedding Video
      </p>
    </div>

    {/* Card 2 */}
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <img
        src={video2}
        alt="Wedding Video"
        className="w-full h-48 object-cover"
      />
      <p className="p-3 text-center font-medium text-gray-800">Video</p>
    </div>

    {/* Card 3 */}
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <img
        src={video3}
        alt="Wedding Video"
        className="w-full h-48 object-cover"
      />
      <p className="p-3 text-center font-medium text-gray-800">Video</p>
    </div>

    {/* Card 4 */}
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <img
        src={video4}
        alt="Wedding Video"
        className="w-full h-48 object-cover"
      />
      <p className="p-3 text-center font-medium text-gray-800">Video</p>
    </div>

    {/* Card 5 */}
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <img
        src={video5}
        alt="Wedding Video"
        className="w-full h-48 object-cover"
      />
      <p className="p-3 text-center font-medium text-gray-800">afgg</p>
    </div>

    {/* Card 6 */}
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <img
        src={video6}
        alt="Wedding Video"
        className="w-full h-48 object-cover"
      />
      <p className="p-3 text-center font-medium text-gray-800">ghhhj</p>
    </div>

    {/* Card 7 */}
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <img
        src={video7}
        alt="Wedding Video"
        className="w-full h-48 object-cover"
      />
      <p className="p-3 text-center font-medium text-gray-800">jjjjkk</p>
    </div>

    {/* Card 8 */}
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <img
        src={video8}
        alt="Wedding Video"
        className="w-full h-48 object-cover"
      />
      <p className="p-3 text-center font-medium text-gray-800">jjjkk</p>
    </div>
  </div>
</section>
{/* ================= SECTION 5: REVIEWS ================= */}
<section className="max-w-5xl mx-auto px-6 py-16 bg-white text-center relative">
  <h2 className="text-xl md:text-2xl font-semibold text-black mb-10">
    Reviews
  </h2>

  <ReviewCarousel />
  
  
</section>


    </div>
  );
}
