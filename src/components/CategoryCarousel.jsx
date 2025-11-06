import React, { useState } from "react";

export default function CategoryCarousel({ items = [] }) {
  const visibleCount = 4; // show 4 images per slide
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(items.length / visibleCount);

  const nextSlide = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const goToPage = (page) => {
    setCurrentPage(page);
  };

  const startIndex = currentPage * visibleCount;
  const visibleItems = items.slice(startIndex, startIndex + visibleCount);

  return (
    <div className="relative w-full">
      {/* ==== IMAGE ROW ==== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-500 ease-in-out">
        {visibleItems.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-lg hover:shadow-lg transition cursor-pointer"
          >
            <div className="overflow-hidden rounded-md shadow-sm">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="mt-3 text-center text-sm md:text-base font-semibold text-gray-800 uppercase">
              {item.title}
            </p>
          </div>
        ))}
      </div>

      {/* ==== PAGINATION ==== */}
      <div className="flex justify-center items-center gap-2 mt-4">
        <button
          onClick={prevSlide}
          className="px-3 py-1 border rounded hover:bg-gray-100"
        >
          «
        </button>

        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => goToPage(index)}
            className={`px-3 py-1 border rounded ${
              index === currentPage
                ? "bg-gray-300 font-semibold"
                : "hover:bg-gray-100"
            }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={nextSlide}
          className="px-3 py-1 border rounded hover:bg-gray-100"
        >
          »
        </button>
      </div>
    </div>
  );
}
