import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaDiscord,
  FaLinkedin,
} from "react-icons/fa";
import MyContainer from "./MyContainer";

const Footer = () => {
  return (
    <footer className="bg-[#0f0f1a] text-gray-300 py-10 px-5 mt-10">
      <MyContainer>
        <div className=" grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-white mb-3">GameHub</h2>
            <p className="text-sm ">
              Your ultimate gaming destination! Discover, play, and stay updated
              with the latest gaming trends and releases.
            </p>
            <p className="text-sm mt-3">
              Built with by <span className="text-purple-400">Rayhan</span>
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-purple-400 transition">Home</li>
              <li className="hover:text-purple-400 transition">All Games</li>
              <li className="hover:text-purple-400 transition">About Us</li>
              <li className="hover:text-purple-400 transition">Contact</li>
              <li className="hover:text-purple-400 transition">
                Login / Register
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Support</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-purple-400 transition">FAQs</li>
              <li className="hover:text-purple-400 transition">
                Privacy Policy
              </li>
              <li className="hover:text-purple-400 transition">
                Terms & Conditions
              </li>
              <li className="hover:text-purple-400 transition">
                Customer Support
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
            <p className="text-sm mb-4">
              Stay connected and never miss an update!
            </p>
            <div className="flex items-center gap-4 text-xl">
              <FaFacebookF className="hover:text-purple-400 cursor-pointer transition" />
              <FaTwitter className="hover:text-purple-400 cursor-pointer transition" />
              <FaYoutube className="hover:text-purple-400 cursor-pointer transition" />
              <FaDiscord className="hover:text-purple-400 cursor-pointer transition" />
              <FaLinkedin className="hover:text-purple-400 cursor-pointer transition" />
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-gray-400 mt-10 border-t border-gray-700 pt-5">
          © 2025 GameHub. All rights reserved.
        </div>
      </MyContainer>
    </footer>
  );
};

export default Footer;
