import React from "react";
import bgImage from "../assets/wedding2-bg.jpg"; // Replace with your background image
import { FaStar } from "react-icons/fa";
// venue images
import venue1 from "../assets/venue1.jpg";
import venue2 from "../assets/venue2.jpg";
import venue3 from "../assets/venue3.jpg";
import venue4 from "../assets/venue4.jpg";
import venue5 from "../assets/venue5.jpg";
import venue6 from "../assets/venue6.jpg";
import venue7 from "../assets/venue7.jpg";
import venue8 from "../assets/venue8.jpg";
import venue9 from "../assets/venue9.jpg";
import venue10 from "../assets/venue10.jpg";
import venue11 from "../assets/venue11.jpg";
import venue12 from "../assets/venue12.jpg";
import makeup1 from "../assets/makeup1.jpg";

export default function Venue() {
  const venues = [
    {
      id: 1,
      name: "ASD Venue , Chennai",
      image: venue1,
      rating: 5,
      reviews: 22,
      guests: "Upto 500 Guests",
    },
    {
      id: 2,
      name: "CVY Venue, Chennai",
      image: venue2,
      rating: 5,
      reviews: 22,
      guests: "Upto 500 Guests",
    },
    {
      id: 3,
      name: "KLM Venue, Chennai",
      image: venue3,
      rating: 5,
      reviews: 22,
      guests: "Upto 500 Guests",
    },
    {
      id: 4,
      name: "EC RESORT, Kanniyakumari",
      image: venue4,
      rating: 5,
      reviews: 22,
      guests: "Upto 500 Guests",
    },
    {
      id: 5,
      name: "FGT RESORT, Madurai",
      image: venue5,
      rating: 5,
      reviews: 22,
      guests: "Upto 500 Guests",
    },
    {
      id: 6,
      name: "LO RESORT, Madurai",
      image: venue6,
      rating: 6,
      reviews: 22,
      guests: "Upto 500 Guests",
    },
    {
      id: 7,
      name: "REM RESORT, Mumbai",
      image: venue7,
      rating: 5,
      reviews: 22,
      guests: "Upto 500 Guests",
    },
{
      id: 8,
      name: "VBG RESORT, Mubai",
      image: venue8,
      rating: 5,
      reviews: 22,
      guests: "Upto 500 Guests",
    },{
      id: 9,
      name: "MIND RESORT, DUBAI",
      image: venue9,
      rating: 5,
      reviews: 22,
      guests: "Upto 500 Guests",
    },{
      id: 10,
      name: "LO RESORT, Madurai",
      image: venue10,
      rating: 5,
      reviews: 22,
      guests: "Upto 500 Guests",
    },{
      id: 11,
      name: "SIMS RESORT, Chennai",
      image: venue11,
      rating: 5,
      reviews: 22,
      guests: "Upto 500 Guests",
    },
    {
      id: 12,
      name: "SFF RESORT, DUBAI",
      image: venue12,
      rating: 5,
      reviews: 22,
      guests: "Upto 500 Guests",
    },
  ];

  return (
    <div className="font-poppins bg-white">
      {/* HERO SECTION */}
      <section
        className="relative h-[70vh] flex flex-col justify-center items-center text-center bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-8">
            Our Wedding Venues
          </h1>

          <div className="flex flex-wrap justify-center gap-3 items-end p-4 rounded-md shadow-md w-full max-w-3xl">
            <select className="w-60 px-4 py-3 rounded-md border border-gray-300 text-gray-700 focus:outline-none">
              <option>Select Category</option>
              <option>Luxury</option>
              <option>Beach</option>
              <option>Garden</option>
            </select>

            <select className="w-60 px-4 py-3 rounded-md border border-gray-300 text-gray-700 focus:outline-none">
              <option>Select Location</option>
              <option>Chennai</option>
              <option>Mumbai</option>
              <option>Delhi</option>
            </select>

            <button className="px-8 py-3 rounded-md bg-gray-300 hover:bg-[#1A1363] hover:text-white font-medium transition">
              Search
            </button>
          </div>
        </div>
      </section>
{/* SECOND FILTER ROW */}
<section className="max-w-6xl mx-auto mt-6 flex flex-wrap justify-center gap-3 rounded-md items-end shadow-md">
  <select className="w-52 px-4 py-3 rounded-md border border-gray-300 text-gray-700 focus:outline-none">
    <option>No. of Guests</option>
    <option>0 - 100</option>
    <option>100 - 300</option>
    <option>300+</option>
  </select>

  <select className="w-52 px-4 py-3 rounded-md border border-gray-300 text-gray-700 focus:outline-none">
    <option>Venue Type</option>
    <option>Indoor</option>
    <option>Outdoor</option>
    <option>Banquet</option>
  </select>

  <select className="w-52 px-4 py-3 rounded-md border border-gray-300 text-gray-700 focus:outline-none">
    <option>Space Preference</option>
    <option>Small</option>
    <option>Medium</option>
    <option>Large</option>
  </select>

  <select className="w-52 px-4 py-3 rounded-md border border-gray-300 text-gray-700 focus:outline-none">
    <option>Rating</option>
    <option>⭐ 1</option>
    <option>⭐ 2</option>
    <option>⭐ 3</option>
    <option>⭐ 4</option>
    <option>⭐ 5</option>
  </select>

  <button className="px-8 py-3 rounded-md bg-gray-300 hover:bg-[#1A1363] hover:text-white font-medium transition">
    Search
  </button>
</section>

      {/* VENUE LIST SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-12 bg-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-black">
            Wedding Venues
          </h2>
          <a href="#" className="text-gray-600 text-sm hover:text-[#1A1363]">
            View All (22)
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {venues.map((venue) => (
            <div
              key={venue.id}
              className="rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-lg transition"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="w-full h-56 object-cover"
                />
                <button className="absolute bottom-2 right-3 text-white text-sm italic">
                  Explore
                </button>
              </div>

              {/* Details */}
              <div className="p-4">
                <h3 className="text-base font-medium text-gray-900">
                  {venue.name}
                </h3>

                <div className="flex items-center text-sm text-gray-800 mt-1">
                  {[...Array(venue.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-500" />
                  ))}
                  <span className="ml-1">{venue.rating}</span>
                  <span className="text-gray-500 ml-1">
                    ({venue.reviews})
                  </span>
                </div>

                <p className="text-gray-700 text-sm mt-1">{venue.guests}</p>
              </div>
            </div>
          ))}
        </div>

      </section>
      {/* INSPIRATION / FEEDBACK SECTION */}
<section className="max-w-6xl mx-auto mt-12 mb-16 border border-gray-300 bg-gray-50 rounded-sm p-6 flex flex-col md:flex-row items-center md:items-start shadow-sm">
  {/* Left Image */}
  <img
    src={makeup1} // replace with your own image
    alt="Bridal Inspiration"
    className="w-full md:w-1/3 h-64 object-cover rounded-sm"
  />

  {/* Right Content */}
  <div className="md:ml-8 mt-6 md:mt-0 flex-1 text-left">
    <h2 className="text-xl font-semibold text-gray-900 mb-3">
      Yours Dreams, Our Dreams...
    </h2>
    <p className="text-gray-700 text-base leading-relaxed mb-6">
      We love to hear from our precious users. For any feedback or queries,
      simply write in to us.
    </p>

    <button className="px-8 py-2 bg-gray-300 hover:bg-[#1A1363] hover:text-white transition rounded font-medium">
      View
    </button>
  </div>
</section>

    </div>
  );
}