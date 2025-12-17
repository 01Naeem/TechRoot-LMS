import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Please login to view dashboard</p>
      </div>
    );
  }

  const stats = [
    { title: "Enrolled Courses", value: 5, path: "/courses" },
    { title: "Completed Lessons", value: 42, path: "/lessons" },
    { title: "Quizzes Attempted", value: 12, path: "/quizzes" },
    { title: "Learning Hours", value: "28h", path: "/courses" },
  ];

  const courses = [
    {
      id: "fullstack-mern",
      title: "Full Stack Development (MERN)",
      progress: 65,
    },
    {
      id: "javascript-frontend",
      title: "JavaScript & Frontend Engineering",
      progress: 40,
    },
    {
      id: "ai-generative",
      title: "AI & Generative AI",
      progress: 20,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      {/* ----- Welcome Section ------ */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          Welcome back, {user.firstName} 👋
        </h1>
        <p className="text-gray-600 mt-1">
          Continue your learning journey with TechRoot LMS
        </p>
      </div>

      {/* ----- Stats Cards ----- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((item) => (
          <div key={item.title} className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">{item.title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {item.value}
            </p>
            <Link to={item.path}>
              <span className="text-blue-800">More</span>
            </Link>
          </div>
        ))}
      </div>

      {/* ---- Continue Learning ---- */}

      <div className="bg-white rounded-xl shadow-sm p-6 mb-10">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Continue Learning
        </h2>

        <div className="space-y-5">
          {courses.map((course, index) => (
            <div
              key={course.title}
              onClick={() => {
                navigate(`/${courses[index].id}`);
              }}
            >
              <div className="flex justify-between mb-1">
                <p className="font-medium text-gray-800">{course.title}</p>
                <span className="text-sm text-gray-500">
                  {course.progress}%
                </span>
              </div>

              <div className="w-full bg-gray-300 rounded-full h-3">
                <div
                  className="bg-sky-600 h-3 rounded-full"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
              <Link className="text-gray-700 font-light text-[12px]">Continue Learning</Link>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate("/courses")}
          className="mt-6 text-sky-600 hover:underline text-sm"
        >
          View all courses →
        </button>
      </div>

      {/* ---- Profile Quick Card ---- */}
      <div className="bg-white rounded-xl shadow-sm p-6 max-w-md">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Your Profile
        </h2>

        <p className="text-sm text-gray-600">
          Name:{" "}
          <span className="text-gray-900 font-medium">
            {user.firstName} {user.lastName}
          </span>
        </p>

        <p className="text-sm text-gray-600 mt-1">
          Skill Level:{" "}
          <span className="capitalize text-gray-900 font-medium">
            {user.skillLevel || "Beginner"}
          </span>
        </p>

        <button
          onClick={() => navigate("/profile")}
          className="mt-4 text-sky-600 hover:underline text-sm"
        >
          View full profile →
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
