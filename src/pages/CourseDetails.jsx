import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import courseCategories from "../data/courses.json";

const CourseDetails = () => {
  const navigate = useNavigate();
  const { courseId } = useParams();

  const course = courseCategories.find(
    (course) => course.id === courseId
  );

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">Course not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">

      {/* ===== Course Header ===== */}
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow p-6 mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">
          {course.title}
        </h1>

        <p className="text-gray-600 mt-3">
          {course.description}
        </p>

        <div className="flex flex-wrap gap-6 mt-5 text-sm text-gray-700">
          <span><strong>Level:</strong> {course.level}</span>
          <span><strong>Duration:</strong> {course.duration}</span>
        </div>

        {/* Progress */}
        <div className="mt-6">
          <div className="flex justify-between text-sm mb-1">
            <span>Course Progress</span>
            <span>{course.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-sky-600 h-2 rounded-full"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>

        <button
          onClick={() =>
            navigate(`/${course.id}/lesson/1`)
          }
          className="mt-6 px-6 py-2 bg-sky-600 text-white rounded hover:bg-sky-700 transition"
        >
          Continue Learning
        </button>
      </div>

      {/* ===== Course Curriculum ===== */}
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Course Curriculum
        </h2>

        <ul className="space-y-3">
          {course.lessons.map((lesson, index) => (
            <li
              key={index}
              className="flex items-center justify-between p-3 border rounded hover:bg-gray-50"
            >
              <span className="text-gray-800">
                {index + 1}. {lesson}
              </span>
              <span className="text-sm text-gray-500">Video</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};

export default CourseDetails;
