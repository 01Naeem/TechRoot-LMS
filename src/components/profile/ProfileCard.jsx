import React from "react";
import { useNavigate } from "react-router-dom";

const ProfileCard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) return null; // don’t show if not logged in

  return (
    <div className="absolute top-17 right-14 bg-white z-500 shadow rounded-lg p-4 w-64">

      <p className="font-semibold text-gray-900">
        {user.firstName} {user.lastName}
      </p>

      <p className="text-sm text-gray-600 truncate">
        {user.email}
      </p>

      <p className="text-xs text-gray-500 mt-1 capitalize">
        Skill: {user.skillLevel || "Beginner"}
      </p>

      <div className="flex justify-between mt-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="text-sky-600 text-sm hover:underline"
        >
          Go To Dashboard
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("loggedInUser");
            navigate("/login");
          }}
          className="text-red-500 text-sm hover:underline"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
