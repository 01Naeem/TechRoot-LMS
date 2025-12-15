import React from "react";
import heroImage from "../../assets/hero_image.png";
import Button from "../common/Button";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  return (
    <section className="relative w-full h-[520px]">

      {/* Background Image */}
      <img
        src={heroImage}
        className="w-full h-full object-cover"
        alt="TechRoot LMS"
      />

      {/* Content on Image */}
      <div className="absolute bottom-8 right-1/6 sm:bottom-16 sm:center-80 max-w-xl text-left text-black">
        <div className="max-w-3xl px-10 text-black font-extralight">
          <h1 className="text-4xl font-bold mb-4">
            Learn Smarter with TechRoot
          </h1>

          <p className="text-lg text-black-300 mb-6">
            AI-powered learning platform for modern skills and career growth.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" onClick={()=>{
              if (user) {
                navigate('/courses')
              } else {
                navigate('/login')
              }
            }}>Explore Courses</Button>
            <Button variant="success" size="lg">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
