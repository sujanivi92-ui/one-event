import React from "react";
import supplierBg from "../assets/supplier-bg.jpg";
import photographer from "../assets/photographer.jpg";
import decorator from "../assets/decorator.jpg";
import planner from "../assets/planner.jpg";
import choreographer from "../assets/choreographer.jpg";
import makeup from "../assets/makeup.jpg";
import bar from "../assets/bar.jpg";
import designer from "../assets/designer.jpg";
import photographer1 from "../assets/photographer1.jpg";
import photographer2 from "../assets/photographer2.jpg";
import photographer3 from "../assets/photographer3.jpg";        
import photographer4 from "../assets/photographer4.jpg";
import designer1 from "../assets/designer1.jpg";
import designer2 from "../assets/designer2.jpg";
import designer3 from "../assets/designer3.jpg";
import designer4 from "../assets/designer4.jpg";
import dancer1 from "../assets/dancer1.jpg";
import dancer2 from "../assets/dancer2.jpg";
import dancer3 from "../assets/dancer3.jpg";
import dancer4 from "../assets/dancer4.jpg";
import dream3 from "../assets/dream3.jpg";  


const Supplier = () => {
  const categories = [
    { id: 1, title: "PHOTOGRAPHER / VIDEOGRAPHER", image: photographer },
    { id: 2, title: "DECORATORS", image: decorator },
    { id: 3, title: "VENUE PLANNERS", image: planner },
    { id: 4, title: "CHOREOGRAPHERS", image: choreographer },
    { id: 5, title: "MAKEUP ARTIST", image: makeup },
    { id: 6, title: "BAR SERVICES", image: bar },
    { id: 7, title: "DESIGNERS", image: designer },
  ];

  return (
    <div className="font-poppins">
      {/* ===== HERO SECTION ===== */}
      <section
        className="relative h-[80vh] w-full bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${supplierBg})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white">
            Our Suppliers
          </h1>
        </div>
      </section>

      {/* ===== SUPPLIER CATEGORIES ===== */}
      <section className="py-16 px-6 md:px-20">
        <h2 className="text-2xl font-semibold mb-12">Suppliers Categories</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-y-12 gap-x-10 justify-items-center">
          {categories.map((cat) => (
            <div key={cat.id} className="text-center">
              <div className="w-36 h-36 mx-auto mb-4">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover rounded-full border-2 border-gray-200 shadow-md hover:scale-105 transition-transform"
                />
              </div>
              <p className="text-sm font-semibold uppercase tracking-wide max-w-[150px] mx-auto">
                {cat.title}
              </p>
            </div>
          ))}
        </div>
      </section>
            {/* ===== POPULAR SUPPLIERS SECTION ===== */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-black">
            Popular Photographers / Videographers
          </h2>
          <a href="#" className="text-gray-600 text-sm hover:text-[#1A1363]">
            View All (22)
          </a>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={photographer1}
              alt="Photographer"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">UIO Viedos</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={photographer2}
              alt="Photographer"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">QWE Viedos</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={photographer3}
              alt="Photographer"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">XYZ Viedos</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={photographer4}
              alt="Photographer"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">ABC Viedos</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>
        </div>

        {/* Pagination Buttons */}
        <div className="flex justify-center mt-10 space-x-2">
          <button className="p-2 border rounded hover:bg-gray-100">&laquo;</button>
          <button className="px-3 py-1 border rounded bg-gray-200">1</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-100">2</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-100">3</button>
          <button className="p-2 border rounded hover:bg-gray-100">&raquo;</button>
        </div>
      </section>
            {/* ===== TRENDING DESIGNERS SECTION ===== */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-black">
            Trending Designers
          </h2>
          <a href="#" className="text-gray-600 text-sm hover:text-[#1A1363]">
            View All (22)
          </a>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={designer1}
              alt="Designer"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">RTY Designers</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={designer2}
              alt="Designer"
                className="w-full h-56 object-cover"
              />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">WER Designers</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={designer3}
              alt="Designer"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">SDF Designers</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={designer4}
              alt="Designer"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">SDF Designers</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>
          </div>
        
        {/* Pagination Buttons */}
        <div className="flex justify-center mt-10 space-x-2">
          <button className="p-2 border rounded hover:bg-gray-100">&laquo;</button>
          <button className="px-3 py-1 border rounded bg-gray-200">1</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-100">2</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-100">3</button>
          <button className="p-2 border rounded hover:bg-gray-100">&raquo;</button>
        </div>
      </section>
            {/* ===== TRENDING CHOREOGRAPHERS SECTION ===== */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-black">
            Trending Choreographers
          </h2>
          <a href="#" className="text-gray-600 text-sm hover:text-[#1A1363]">
            View All (22)
          </a>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={dancer1}
              alt="Dancer"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">MNO Dansers</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={dancer2}
              alt="Dancer"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">BHY Danser</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={dancer3}
              alt="Dancer"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">WDR Danser</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border hover:shadow-md transition">
            <img
              src={dancer4}
              alt="Dancer"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-base font-semibold text-gray-800">PQR Dansers</h3>
              <p className="font-bold text-gray-900">Chennai</p>
              <p className="text-sm text-gray-600">★★★★★ 5 (22)</p>
            </div>
          </div>
        </div>

        {/* Pagination Buttons */}
        <div className="flex justify-center mt-10 space-x-2">
          <button className="p-2 border rounded hover:bg-gray-100">&laquo;</button>
          <button className="px-3 py-1 border rounded bg-gray-200">1</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-100">2</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-100">3</button>
          <button className="p-2 border rounded hover:bg-gray-100">&raquo;</button>
        </div>
      </section>
            {/* ===== INSPIRATION / CONTACT SECTION ===== */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="border border-gray-300 bg-gray-50 p-6 md:p-10 flex flex-col md:flex-row items-center gap-8">
          {/* Left Image */}
          <div className="flex-shrink-0">
            <img
              src={dream3}
              alt="Wedding Planner"
              className="w-72 h-72 object-cover rounded"
            />
          </div>

          {/* Right Text Content */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Your Dreams, Our Dreams...
            </h2>
            <p className="text-gray-700 text-base mb-6 leading-relaxed">
              We love to hear from our precious users. For any feedback or
              queries, simply write in to us and let us know how we can help make
              your wedding dreams come true.
            </p>

            <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium px-8 py-2 rounded">
              View
            </button>
          </div>
        </div>
      </section>




    </div>
  );
};

export default Supplier;
