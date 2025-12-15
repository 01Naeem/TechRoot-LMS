import React from "react";

const HowItWorks = () => {
  return (
    <div>
      <div className="text-center mb-16 mt-15">
        <h2 className="text-3xl font-bold text-gray-900">How TechRoot Works</h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          A simple and structured learning process designed to help you grow
          from beginner to job-ready.
        </p>
      </div>

      <section className="text-gray-600 body-font">
        <div className="container px-5 mx-auto flex flex-wrap">
          {/* STEP 1 */}
          <div className="flex relative pt-10 pb-20 sm:items-center md:w-2/3 mx-auto">
            <div className="h-full w-6 absolute inset-0 flex items-center justify-center">
              <div className="h-full w-1 bg-gray-200 pointer-events-none"></div>
            </div>

            <div className="flex-shrink-0 w-6 h-6 rounded-full mt-10 sm:mt-0 inline-flex items-center justify-center bg-indigo-500 text-white relative z-10 font-medium text-sm">
              1
            </div>

            <div className="flex-grow md:pl-8 pl-6 flex sm:items-center items-start flex-col sm:flex-row">
              <div className="flex-shrink-0 w-24 h-24 bg-indigo-100 text-indigo-500 rounded-full inline-flex items-center justify-center">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-12 h-12"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>

              <div className="flex-grow sm:pl-6 mt-6 sm:mt-0">
                <h2 className="font-medium text-gray-900 mb-1 text-xl">
                  Create Your Account
                </h2>
                <p className="leading-relaxed">
                  Sign up on TechRoot LMS in seconds and set up your learner
                  profile to begin your learning journey.
                </p>
              </div>
            </div>
          </div>

          {/* STEP 2 */}
          <div className="flex relative pb-20 sm:items-center md:w-2/3 mx-auto">
            <div className="h-full w-6 absolute inset-0 flex items-center justify-center">
              <div className="h-full w-1 bg-gray-200 pointer-events-none"></div>
            </div>

            <div className="flex-shrink-0 w-6 h-6 rounded-full mt-10 sm:mt-0 inline-flex items-center justify-center bg-indigo-500 text-white relative z-10 font-medium text-sm">
              2
            </div>

            <div className="flex-grow md:pl-8 pl-6 flex sm:items-center items-start flex-col sm:flex-row">
              <div className="flex-shrink-0 w-24 h-24 bg-indigo-100 text-indigo-500 rounded-full inline-flex items-center justify-center">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-12 h-12"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                </svg>
              </div>

              <div className="flex-grow sm:pl-6 mt-6 sm:mt-0">
                <h2 className="font-medium text-gray-900 mb-1 text-xl">
                  Choose Your Course
                </h2>
                <p className="leading-relaxed">
                  Explore industry-focused courses like Full Stack, AI, Data
                  Science, and more—designed for real careers.
                </p>
              </div>
            </div>
          </div>

          {/* STEP 3 */}
          <div className="flex relative pb-20 sm:items-center md:w-2/3 mx-auto">
            <div className="h-full w-6 absolute inset-0 flex items-center justify-center">
              <div className="h-full w-1 bg-gray-200 pointer-events-none"></div>
            </div>

            <div className="flex-shrink-0 w-6 h-6 rounded-full mt-10 sm:mt-0 inline-flex items-center justify-center bg-indigo-500 text-white relative z-10 font-medium text-sm">
              3
            </div>

            <div className="flex-grow md:pl-8 pl-6 flex sm:items-center items-start flex-col sm:flex-row">
              <div className="flex-shrink-0 w-24 h-24 bg-indigo-100 text-indigo-500 rounded-full inline-flex items-center justify-center">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-12 h-12"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="5" r="3"></circle>
                  <path d="M12 22V8M5 12H2a10 10 0 0020 0h-3"></path>
                </svg>
              </div>

              <div className="flex-grow sm:pl-6 mt-6 sm:mt-0">
                <h2 className="font-medium text-gray-900 mb-1 text-xl">
                  Learn with AI & Practice
                </h2>
                <p className="leading-relaxed">
                  Watch video lessons, practice with projects, attempt quizzes,
                  and get AI-powered learning support.
                </p>
              </div>
            </div>
          </div>

          {/* STEP 4 */}
          <div className="flex relative pb-10 sm:items-center md:w-2/3 mx-auto">
            <div className="h-full w-6 absolute inset-0 flex items-center justify-center">
              <div className="h-full w-1 bg-gray-200 pointer-events-none"></div>
            </div>

            <div className="flex-shrink-0 w-6 h-6 rounded-full mt-10 sm:mt-0 inline-flex items-center justify-center bg-indigo-500 text-white relative z-10 font-medium text-sm">
              4
            </div>

            <div className="flex-grow md:pl-8 pl-6 flex sm:items-center items-start flex-col sm:flex-row">
              <div className="flex-shrink-0 w-24 h-24 bg-indigo-100 text-indigo-500 rounded-full inline-flex items-center justify-center">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-12 h-12"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>

              <div className="flex-grow sm:pl-6 mt-6 sm:mt-0">
                <h2 className="font-medium text-gray-900 mb-1 text-xl">
                  Track Progress & Grow
                </h2>
                <p className="leading-relaxed">
                  Monitor your progress, earn certificates, and move closer to
                  your career goals with TechRoot.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
