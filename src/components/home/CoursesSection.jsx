import React from "react";
import coursesImage from "../../assets/courses_image.png";
import Button from "../common/Button";
import { Link } from "react-router-dom";

/* ================= COURSE CATEGORIES DATA ================= */
const courseCategories = [
  {
    id: "fullstack-mern-python",
    title: "Full Stack Development",
    description:
      "Become a job-ready full stack developer by mastering MERN Stack and Python, APIs, databases, authentication, and deployment.",
  },
  {
    id: "javascript-frontend",
    title: "JavaScript & Frontend Engineering",
    description:
      "Build modern, fast, and scalable user interfaces using JavaScript, React, Tailwind CSS, and frontend best practices.",
  },
  {
    id: "ai-generative",
    title: "AI & Generative AI",
    description:
      "Learn AI fundamentals, prompt engineering, and generative AI tools to build intelligent, future-ready applications.",
  },
];

const CoursesSection = () => {
  return (
    <div className="py-10">
      <h2 className="text-3xl font-bold text-center mb-5 text-gray-900">
        Explore Our Learning Paths
      </h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
        Industry-aligned courses designed to help you build real-world skills
        and grow your career.
      </p>

      <section className="text-gray-600 body-font">
        <div className="container px-5 mx-auto flex flex-row-reverse flex-wrap">
          
          {/* ================= IMAGE SECTION ================= */}
          <div className="lg:w-1/2 w-full mb-10 lg:mb-0 rounded-lg overflow-hidden">
            <img
              alt="TechRoot Courses"
              className="bg-indigo-100 object-cover object-center h-full w-full"
              src={coursesImage}
            />
          </div>

          {/* ================= COURSE CATEGORIES ================= */}
          <div className="flex flex-col flex-wrap lg:py-6 -mb-10 lg:w-1/2 lg:pl-12 lg:text-left text-center">
            {courseCategories.map((course, index) => (
              <div
                key={index}
                className="flex flex-col mb-10 lg:items-start items-center"
              >
                {/* Icon */}
                <div className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-5">
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                  </svg>
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <h2 className="text-gray-900 text-lg title-font font-semibold mb-3">
                    {course.title}
                  </h2>

                  <p className="leading-relaxed text-base">
                    {course.description}
                  </p>

                  <Link to={`/${course.id}`}>
                    <span className="mt-3 text-indigo-500 inline-flex items-center cursor-pointer hover:underline">
                      Explore Courses
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        className="w-4 h-4 ml-2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7"></path>
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
            ))}
            <Link to="/courses">
              <Button variant="" className="md:max-w-40">
                Explore More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CoursesSection;
