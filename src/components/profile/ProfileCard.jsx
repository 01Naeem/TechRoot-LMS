import React from "react";
import { useNavigate } from "react-router-dom";

const ProfileCard = ({ onClose, setOpen }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) return null;

  return (
    <div
      className="
        absolute
        top-20
        left-4 md:left-6
        lg:left-auto lg:right-14
        bg-white
        z-50
        shadow-lg
        rounded-lg
        p-6
        pt-8
        w-64
      "
    >
      <p className="font-semibold text-gray-900">
        {user.firstName} {user.lastName}
      </p>

      <p className="text-sm text-gray-600 truncate">{user.email}</p>

      <p className="text-xs text-gray-500 mt-1 capitalize">
        Skill: {user.skillLevel || "Beginner"}
      </p>

      <div className="flex justify-between mt-4">
        <button
          onClick={() => {
            navigate("/dashboard");
            onClose(false);
            setOpen(false);
          }}
          className="text-sky-600 text-sm hover:underline"
        >
          Go To Dashboard
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("loggedInUser");
            onClose();
            setOpen();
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
