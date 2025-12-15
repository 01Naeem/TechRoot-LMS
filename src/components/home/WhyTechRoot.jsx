import React from "react";
import AIPoweredLearning from "../../assets/AI_Powered_Learning.png";
import IndustryReady from "../../assets/Industry_Ready.png";
import HandsOn from "../../assets/Hands_On.png";
import StructuredLearning from "../../assets/Structured_Learning_Paths.png";
import MentorSupport from "../../assets/Mentor_Support.png";
import ProgressTracking from "../../assets/Progress_Tracking.png";
import LearnAnytimeAnywhere from "../../assets/Learn_Anytime_Anywhere.png";
import CareerSupport from "../../assets/Career_Support.png";

const WhyTechRoot = () => {
  const whyTechRootData = [
    {
      iconImage: AIPoweredLearning,
      title: "AI-Powered Learning",
      description:
        "Personalized learning paths and AI-assisted guidance to help students learn faster and smarter.",
    },
    {
      iconImage: IndustryReady,
      title: "Industry-Ready Skills",
      description:
        "Curriculum designed around real job roles, modern tech stacks, and industry demands.",
    },
    {
      iconImage: HandsOn,
      title: "Hands-On Projects",
      description:
        "Build real-world applications and systems while learning, not just theory.",
    },
    {
      iconImage: StructuredLearning,
      title: "Structured Learning Paths",
      description:
        "Beginner-to-advanced learning journeys that keep students focused and confident.",
    },
    {
      iconImage: MentorSupport,
      title: "Mentor Support",
      description:
        "Guidance from experienced mentors and collaborative learning with peers.",
    },
    {
      iconImage: ProgressTracking,
      title: "Progress Tracking",
      description:
        "Track lessons, quizzes, and skill growth with clear progress analytics.",
    },
    {
      iconImage: LearnAnytimeAnywhere,
      title: "Learn Anytime, Anywhere",
      description:
        "Flexible, device-friendly learning with recorded lessons and self-paced progress.",
    },
    {
      iconImage: CareerSupport,
      title: "Career Support",
      description:
        "Resume guidance, interview preparation, and career-focused mentorship.",
    },
  ];

  return (
    <div>
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Why TechRoot</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              A smarter, faster, and more practical way to learn industry-ready
              skills.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card */}
            {whyTechRootData.map((data, index) => {
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow text-center"
                >
                  <div className="w-15 h-15 mx-auto mb-4 flex items-center justify-center rounded-full bg-indigo-100">
                    {/* icon */}
                    <img src={data.iconImage} alt="" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{data.title}</h3>
                  <p className="text-gray-600 text-sm">{data.description}</p>
                </div>
              );
            })}

            {/* Repeat cards */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyTechRoot;
