import React, { useState } from "react";
import quizQuestions from "../data/quizzes.json"

const QuizPage = () => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleOptionClick = (index) => {
    setAnswers({ ...answers, [current]: index });
  };

  const nextQuestion = () => {
    if (current < quizQuestions.length - 1) {
      setCurrent(current + 1);
    }
  };

  const prevQuestion = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const submitQuiz = () => {
    setSubmitted(true);
  };

  const score = quizQuestions.reduce((total, q, index) => {
    return total + (answers[index] === q.correctAnswer ? 1 : 0);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white shadow rounded-xl p-6 max-w-2xl w-full">

        {!submitted ? (
          <>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Quiz Assessment
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Question {current + 1} of {quizQuestions.length}
            </p>

            {/* Question */}
            <h3 className="text-lg font-medium mb-4">
              {quizQuestions[current].question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {quizQuestions[current].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleOptionClick(index)}
                  className={`w-full text-left p-3 rounded border transition
                    ${
                      answers[current] === index
                        ? "bg-sky-100 border-sky-500"
                        : "bg-white border-gray-300 hover:bg-gray-100"
                    }
                  `}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={prevQuestion}
                disabled={current === 0}
                className="px-4 py-2 text-sm bg-gray-200 rounded disabled:opacity-50"
              >
                Previous
              </button>

              {current === quizQuestions.length - 1 ? (
                <button
                  onClick={submitQuiz}
                  className="px-4 py-2 bg-sky-600 text-white rounded hover:bg-sky-700"
                >
                  Submit Quiz
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  className="px-4 py-2 bg-sky-600 text-white rounded hover:bg-sky-700"
                >
                  Next
                </button>
              )}
            </div>
          </>
        ) : (
          /* Result Screen */
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Quiz Completed 🎉
            </h2>

            <p className="text-lg mb-2">
              Your Score:
              <span className="font-bold text-sky-600">
                {" "}
                {score} / {quizQuestions.length}
              </span>
            </p>

            <p className="text-gray-600 mb-6">
              {score >= quizQuestions.length / 2
                ? "Great job! You passed the quiz."
                : "Keep practicing and try again."}
            </p>

            <button
              onClick={() => {
                setAnswers({});
                setCurrent(0);
                setSubmitted(false);
              }}
              className="px-5 py-2 bg-sky-600 text-white rounded hover:bg-sky-700"
            >
              Retake Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizPage;
