import React, { useState } from "react";
import user1 from "../assets/review1.jpg";
import user2 from "../assets/review1.jpg";
import user3 from "../assets/review1.jpg";

export default function ReviewCarousel() {
  const reviews = [
    {
      name: "Celin",
      text: "Aihole is one of the least explored architectural treasures in Karnataka, offering a wedding experience like no other amidst ancient temples and carvings.",
      image: user1,
    },
    {
      name: "John",
      text: "A wonderful experience — the venue, decoration, and photography were all beyond expectations. Highly recommended for all couples.",
      image: user2,
    },
    {
      name: "Anjala",
      text: "Our wedding was truly magical! The planners handled everything beautifully and made our day unforgettable.",
      image: user3,
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextReview = () => {
    setCurrent((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* User Image */}
      <img
        src={reviews[current].image}
        alt={reviews[current].name}
        className="w-16 h-16 object-cover rounded-full border-4 border-white shadow-md mb-[-20px] z-10"
      />

      {/* Review Card */}
      <div className="bg-gray-100 rounded-xl shadow-md px-8 py-6 max-w-xl relative flex flex-col items-center">
        {/* Arrows */}
        <button
          onClick={prevReview}
          className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-black text-white rounded-full p-2 hover:bg-[#1A1363] transition"
        >
          ‹
        </button>

        <div className="mt-6">
          <h3 className="font-semibold text-lg text-gray-900 mb-2">
            {reviews[current].name}
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            {reviews[current].text}
          </p>
        </div>

        <button
          onClick={nextReview}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-black text-white rounded-full p-2 hover:bg-[#1A1363] transition"
        >
          ›
        </button>
      </div>

    
      <div className="flex mt-6 space-x-2">
        {reviews.map((_, index) => (
          <span
            key={index}
            className={`h-2 w-2 rounded-full ${
              index === current ? "bg-[#1A1363]" : "bg-gray-300"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
}
