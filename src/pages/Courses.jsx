import React from "react";
// import coursesImage from "../assets/courses_image.png";
import Button from "../components/common/Button";
import { Link } from "react-router-dom";
/* ================= COURSE CATEGORIES DATA ================= */
const courseCategories = [
  {
    id: "fullstack-mern",
    title: "Full Stack Development (MERN)",
    description:
      "Become a job-ready full stack developer by mastering MongoDB, Express, React, and Node.js, along with APIs, authentication, and deployment.",
  },
  {
    id: "fullstack-python",
    title: "Full Stack Development (Python)",
    description:
      "Learn full stack development using Python with Django/Flask, REST APIs, databases, authentication, and deployment of real-world applications.",
  },
  {
    id: "javascript-frontend",
    title: "JavaScript & Frontend Engineering",
    description:
      "Build modern, fast, and scalable user interfaces using JavaScript, React, Tailwind CSS, and frontend best practices.",
  },
  {
    id: "backend-development-apis",
    title: "Backend Development & APIs",
    description:
      "Design secure and scalable backend systems using Node.js, Express, REST APIs, authentication, and database integration.",
  },
  {
    id: "data-structures-algorithms",
    title: "data-structures-algorithms",
    description:
      "Strengthen problem-solving skills with data structures, algorithms, and coding interview preparation using C++ and JavaScript.",
  },
  {
    id: "ai-generative",
    title: "AI & Generative AI",
    description:
      "Learn AI fundamentals, prompt engineering, and generative AI tools to build intelligent, future-ready applications.",
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    description:
      "Analyze and visualize data using Excel, SQL, Python, and BI tools to make data-driven business decisions.",
  },
  {
    id: "data-science-machine-learning",
    title: "Data Science & Machine Learning",
    description:
      "Master data science workflows, machine learning algorithms, and real-world projects using Python and popular libraries.",
  },
  {
    id: "cloud-devops",
    title: "Cloud Computing & DevOps",
    description:
      "Learn cloud fundamentals, deployment, CI/CD pipelines, Docker, and DevOps practices for scalable applications.",
  },
  {
    id: "cyber-security",
    title: "Cyber Security Fundamentals",
    description:
      "Understand security concepts, common vulnerabilities, ethical hacking basics, and best practices for secure systems.",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Growth",
    description:
      "Learn SEO, social media marketing, performance ads, analytics, and digital strategies to grow online presence.",
  },
];

const Courses = () => {
  return (
    <div className="py-10 px-10">
      <h2 className="text-3xl font-bold text-center mb-5 text-gray-900">
        Explore Our Learning Paths
      </h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
        Industry-aligned courses designed to help you build real-world skills
        and grow your career.
      </p>

      {/* ================= COURSE CATEGORIES ================= */}
      <div className="m-auto lg:py-4 -mb-4 lg:w-full lg:pl-4 text-center">
        {courseCategories.map((course, index) => (
          <div
            key={index}
            className="flex flex-col mb-10 lg:items-center items-center"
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

              <p className="leading-relaxed text-base">{course.description}</p>

              <Link to={`/${course.id}`}>
                <span className="mt-3 text-indigo-500 inline-flex items-center cursor-pointer hover:underline">
                  View Courses Details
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
      </div>
    </div>
  );
};

export default Courses;
