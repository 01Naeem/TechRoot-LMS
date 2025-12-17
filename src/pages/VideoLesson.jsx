import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import courses from "../data/courses.json";

const VideoLesson = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === courseId);
  const lessonIndex = Number(lessonId) - 1;

  if (!course || !course.lessons[lessonIndex]) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">Lesson not found</p>
      </div>
    );
  }

  const lessonTitle = course.lessons[lessonIndex];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* ===== VIDEO PLAYER ===== */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow p-4">
          <h1 className="text-2xl font-semibold mb-4">
            {lessonTitle}
          </h1>

          {/* Video */}
          <div className="w-full aspect-video bg-black rounded overflow-hidden">
            <video
              controls
              className="w-full h-full"
              src="https://www.w3schools.com/html/mov_bbb.mp4"
            />
          </div>

          {/* Lesson Actions */}
          <div className="flex justify-between items-center mt-6">
            <button
              onClick={() =>
                navigate(`/${courseId}/${lessonIndex}`)
              }
              disabled={lessonIndex === 0}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Previous
            </button>

            <button
              className="px-6 py-2 bg-sky-600 text-white rounded hover:bg-sky-700 transition"
            >
              Mark as Completed
            </button>

            <button
              onClick={() =>
                navigate(`/${courseId}/${lessonIndex + 2}`)
              }
              disabled={lessonIndex === course.lessons.length - 1}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>

        {/* ===== LESSON SIDEBAR ===== */}
        <aside className="bg-white rounded-xl shadow p-4">
          <h2 className="font-semibold text-lg mb-4">
            Course Content
          </h2>

          <ul className="space-y-2">
            {course.lessons.map((lesson, index) => (
              <li
                key={index}
                onClick={() =>
                  navigate(`/${courseId}/${index + 1}`)
                }
                className={`p-2 rounded cursor-pointer text-sm
                  ${
                    index === lessonIndex
                      ? "bg-sky-100 text-sky-700 font-medium"
                      : "hover:bg-gray-100"
                  }
                `}
              >
                {index + 1}. {lesson}
              </li>
            ))}
          </ul>
        </aside>

      </div>
    </div>
  );
};

export default VideoLesson;
