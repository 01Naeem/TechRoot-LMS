import React from "react";
import { Link } from "react-router-dom";

// Image
import Logo from "../../assets/TECHROOT-LOGO-HZ.png";

// Icons
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { AiOutlineYoutube, AiOutlinePinterest } from "react-icons/ai";
import { LiaHeadsetSolid } from "react-icons/lia";

const Footer = () => {
  return (
    <footer
      className="w-full text-[#d4af37]
      bg-[radial-gradient(circle_at_20%_30%,#ffffff_0%,#f0f5ff_25%,#e1ebf8_50%,#d1e0f0_75%,#b8d4e6_100%)]"
    >
      {/* ================= TOP BAR ================= */}
      <div className="w-full bg-[rgba(211,211,211,0.47)] px-[2.8%]">
        <div className="flex flex-wrap items-center h-[60px] text-black font-medium">
          <div className="flex w-full gap-6 md:w-[47%] items-center justify-around md:justify-between px-5 text-center">
            <img src={Logo} alt="TechRoot LMS" className="h-15" />
            <p className="text-sm">Learn Smarter with AI-Powered Education</p>
          </div>
        </div>
      </div>

      {/* ================= MAIN FOOTER ================= */}
      <div className="w-full px-[2.8%] py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 text-center gap-10 text-gray-600">
          {/* COLUMN 1 */}
          <div className="space-y-9">
            <div className="flex items-center justify-center">
              <LiaHeadsetSolid className="text-[64px] text-gray-400" />
              <div>
                <p className="text-sm">Need Help? Student Support</p>
                <h5 className="font-bold text-black">+91 98765 43210</h5>
                <p className="font-bold text-black">support@techroot.in</p>
              </div>
            </div>

            <div>
              <p className="font-bold text-black mb-1">Head Office</p>
              <p className="text-sm">MP Nagar, Zone-1, Bhopal, India</p>
            </div>

            <div className="flex justify-center gap-7 text-[28px] text-gray-500">
              <FaWhatsapp className="hover:text-[rgb(205,66,89)] cursor-pointer" />
              <FaInstagram className="hover:text-[rgb(205,66,89)] cursor-pointer" />
              <CiFacebook className="hover:text-[rgb(205,66,89)] cursor-pointer" />
              <AiOutlineYoutube className="hover:text-[rgb(205,66,89)] cursor-pointer" />
              <AiOutlinePinterest className="hover:text-[rgb(205,66,89)] cursor-pointer" />
            </div>
          </div>

          {/* COLUMN 2 */}
          <div>
            <h5 className="text-black font-bold mb-4">Our Programs</h5>
            <ul className="space-y-2 text-sm">
              <li>Full Stack Development (MERN)</li>
              <li>Python Full Stack</li>
              <li>JavaScript Mastery</li>
              <li>AI Generalist</li>
              <li>Generative AI</li>
              <li>Data Analytics</li>
              <li>Digital Marketing</li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div>
            <h5 className="text-black font-bold mb-4">TechRoot</h5>
            <ul className="space-y-2 text-sm">
              <li>About Us</li>
              <li>Our Mentors</li>
              <li>Learning Model</li>
              <li>Careers</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* COLUMN 4 */}
          <div>
            <h5 className="text-black font-bold mb-4">Student Support</h5>
            <ul className="space-y-2 text-sm">
              <li>Login / Register</li>
              <li>My Dashboard</li>
              <li>My Courses</li>
              <li>Certificates</li>
              <li>FAQs</li>
              <li>Help Center</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="w-full bg-[rgba(211,211,211,0.47)] px-[2.8%] py-2 align-middle">
        <div className="flex items-center justify-between text-black text-sm">
          <span>
            © {new Date().getFullYear()} TechRoot LMS — All Rights Reserved
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
