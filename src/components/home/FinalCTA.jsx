import React from "react";

const FinalCTA = () => {
  return (
    <div>
      <section className="w-full bg-gradient-to-r from-sky-600 to-indigo-600 py-24">
        <div className="max-w-4xl mx-auto text-center px-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Start Learning Smarter with TechRoot
          </h2>

          <p className="text-lg text-white/90 mb-10">
            Build industry-ready skills with structured courses, hands-on
            projects, and AI-powered learning support.
          </p>

          <button
            className="px-8 py-4 bg-white text-sky-700 font-semibold rounded-lg
      hover:bg-gray-100 transition"
          >
            Get Started Free
          </button>
        </div>
      </section>
    </div>
  );
};

export default FinalCTA;
