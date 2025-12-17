import React from "react";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import { Outlet, Route, Routes } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Courses from "./pages/Courses";
import Dashboard from "./pages/Dashboard";
import QuizPage from "./pages/QuizPage";
import CourseDetails from "./pages/CourseDetails";
import VideoLesson from "./pages/VideoLesson";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="registration" element={<Signup />} />
          <Route path="login" element={<Login />} />
          <Route path="courses" element={<Courses />} />
          <Route path=":courseId" element={<CourseDetails />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="quizzes" element={<QuizPage />} />
          <Route path=":courseId/:lessonId" element={<VideoLesson />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
