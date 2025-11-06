import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import logo from "../assets/logo.png"; // ✅ your One Event logo image

const Footer = () => {
  return (
    <footer className="bg-[#FAFAFA] text-black py-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* ✅ Left Section - Logo + Social Media */}
        <div className="col-span-1 flex flex-col space-y-4">
          <img src={logo} alt="One Event" className="h-14 w-auto" />

          <div>
            <p className="text-sm font-medium mb-2 mt-4">Social Media</p>
            <div className="flex space-x-4 text-gray-700 text-lg">
              <a href="#" className="hover:text-[#1A1363]">
                <FaFacebookF />
              </a>
              <a href="#" className="hover:text-[#1A1363]">
                <FaTwitter />
              </a>
              <a href="#" className="hover:text-[#1A1363]">
                <FaLinkedinIn />
              </a>
              <a href="#" className="hover:text-[#1A1363]">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* ✅ Venues */}
        <div>
          <h3 className="font-semibold mb-3">Venues</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>Chennai</li>
            <li>Mumbai</li>
            <li>Dubai</li>
            <li>Delhi</li>
            <li>Madurai</li>
            <li>KanniyaKumari</li>
          </ul>
        </div>

        {/* ✅ Suppliers */}
        <div>
          <h3 className="font-semibold mb-3">Suppliers</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>Photographers</li>
            <li>Decorators</li>
            <li>Venues Planner</li>
            <li>Choreographers</li>
            <li>Designers</li>
            <li>Makeup Artists</li>
          </ul>
        </div>

        {/* ✅ Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>About Us</li>
            <li>Careers</li>
            <li>Contact Us</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        {/* ✅ Newsletter */}
        <div>
          <h3 className="font-semibold mb-3">Newsletter</h3>
          <p className="text-sm text-gray-700 mb-3">
            Subscribe To Get Latest Media Updates
          </p>
          <button className="px-5 py-2 border rounded-md text-sm font-medium hover:bg-[#1A1363] hover:text-white transition-all">
            Live Chat
          </button>
        </div>
      </div>

      {/* ✅ Bottom note */}
      <div className="mt-10 text-center text-sm text-gray-600">
        Made with ❤️ by{" "}
        <a
          href="https://thecreation.design"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#1A1363] font-medium hover:underline"
        >
          thecreation.design
        </a>
      </div>
    </footer>
  );
};

export default Footer;
