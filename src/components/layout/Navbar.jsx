import { Link } from "react-router-dom";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import Logo from "../../assets/TECHROOT-LOGO-HZ.png";
import Button from "../common/Button";
import { useNavigate } from "react-router-dom";
import { FaRegUserCircle } from "react-icons/fa";
import ProfileCard from "../profile/ProfileCard";

// Icons
import { IoHomeOutline } from "react-icons/io5";
import { MdOutlineDashboard } from "react-icons/md";
import { IoBookOutline } from "react-icons/io5";
import { SiStudyverse } from "react-icons/si";
import { GiProgression } from "react-icons/gi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", icon: IoHomeOutline, path: "/" },
    { name: "Dashboard", icon: MdOutlineDashboard, path: "/dashboard" },
    { name: "Courses", icon: IoBookOutline, path: "/courses" },
    { name: "My Learning", icon: SiStudyverse, path: "/my-courses" },
    { name: "Progress", icon: GiProgression, path: "/progress" },
  ];

  const [profileView, setProfileView] = useState(false);

  const navigate = useNavigate();

  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));

  return (
    <header className="relative w-full bg-white shadow px-10 z-50">
      {/* ================= TOP BAR ================= */}
      <div className="flex items-center justify-between h-16">
        {/* Logo */}

        <Link to="/">
          <img src={Logo} alt="TechRoot LMS" className="h-10" />
        </Link>

        {/* ================= DESKTOP NAV ================= */}
        <div className="relative hidden lg:flex items-center mx-5 gap-7">
          {navLinks.map((link) => {
            const Icon = link.icon; // 👈 important

            return (
              <Link
                key={link.path}
                to={link.path}
                className="flex items-center gap-2 text-gray-800 hover:text-sky-600 transition"
                onClick={() => setOpen(false)}
              >
                <Icon className="text-lg" />
                <span>{link.name}</span>
              </Link>
            );
          })}

          {loggedUser ? (
            ""
          ) : (
            <Button
              variant="success_light"
              onClick={() => {
                setOpen(false);
                navigate("/login");
              }}
            >
              Login
            </Button>
          )}
          {loggedUser ? (
            <button
              className="cursor-pointer"
              onClick={() => setProfileView(!profileView)}
            >
              <FaRegUserCircle className="text-3xl" />
            </button>
          ) : (
            <Button
              variant="primary_light"
              onClick={() => navigate("/registration")}
            >
              Sign Up
            </Button>
          )}
        </div>

        {/* ================= HAMBURGER (MOBILE) ================= */}
        <button
          className="lg:hidden text-3xl text-gray-800 cursor-pointer"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`
          lg:hidden absolute top-full left-0 pl-4 pr-4 w-full z-50
          bg-white shadow-xl
          transition-all duration-300 ease-out
          ${
            open
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }
        `}
      >
        <div className="flex flex-col gap-4 px-6 py-6">
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 text-gray-800 hover:text-sky-600 transition"
              >
                <Icon className="text-xl" />
                <span>{link.name}</span>
              </Link>
            );
          })}

          <div className="flex gap-3 pt-3">
            {loggedUser ? (
              <button
                className="cursor-pointer"
                onClick={() => setProfileView(!profileView)}
              >
                <div className="flex gap-2">
                  <FaRegUserCircle className="text-2xl m-0 p-0" />
                  <span>Profile</span>
                </div>
              </button>
            ) : (
              <Button
                variant="success_light"
                className="w-full"
                onClick={() => {
                  setOpen(false);
                  navigate("/login");
                }}
              >
                Login
              </Button>
            )}
            {loggedUser ? (
              ""
            ) : (
              <Button
                variant="primary_light"
                className="w-full"
                onClick={() => {
                  setOpen(false);
                  navigate("/registration");
                }}
              >
                Sign Up
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* ================= OVERLAY ================= */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => {
            setOpen(false);
          }}
        />
      )}
      {profileView && (
        <>
          {/* 🔹 Overlay for profile */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setProfileView(false)}
          />

          {/* 🔹 Profile Card */}
          <ProfileCard
            setOpen={setOpen}
            onClose={() => setProfileView(false)}
          />
        </>
      )}
    </header>
  );
}
