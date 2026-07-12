import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Trophy, RotateCcw, Home, ChevronDown, CheckCircle } from "lucide-react";

const Result = ({ questions, answers, language }) => {
  const navigate = useNavigate();
  const { user, api } = useAuth();
  const [openIndex, setOpenIndex] = useState(null);

  const total = questions.length;
  const correct = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0),
    0
  );
  const wrong = total - correct;
  const percentage = Math.round((correct / total) * 100);

  useEffect(() => {
    if (user) updateScore();
  }, []);

  const updateScore = async () => {
    try {
      await api.put("/auth/score", {
        score: percentage,
        totalQuestions: total,
      });

      await api.post("/quiz-results", {
        language: language || "General Quiz",
        topic: "General Topic",
        score: percentage,
        totalQuestions: total,
      });
    } catch (error) {
      console.error("Failed to save score", error);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 min-h-screen flex items-center justify-center p-3">

      <div className="bg-[#112a46]/90 rounded-xl shadow-xl border border-slate-700 flex flex-col max-h-[85vh] overflow-hidden">

        {/* 🔹 COMPACT HERO */}
        <div className="bg-gradient-to-br from-sky-900 to-slate-900 p-5 text-center">
          <div className="flex justify-center mb-2">
            <Trophy className="w-8 h-8 text-yellow-400" />
          </div>

          <h1 className="text-xl font-semibold text-white">Quiz Completed</h1>

          <div className="mt-2">
            <span className="text-4xl font-bold text-white">{percentage}%</span>
          </div>

          {/* Mini Stats */}
          <div className="flex justify-center gap-3 mt-4 text-xs">
            <div className="bg-green-600/30 px-3 py-1 rounded">
              <span className="text-green-700 font-bold">{correct}</span> Correct
            </div>
            <div className="bg-red-600/30 px-3 py-1 rounded">
              <span className="text-red-700 font-bold">{wrong}</span> Wrong
            </div>
            <div className="bg-blue-600/30 px-3 py-1 rounded">
              <span className="text-blue-700 font-bold">{total}</span> Total
            </div>
          </div>
        </div>

        {/* 🔹 REVIEW */}
        <div className="p-4 flex-1 overflow-y-auto bg-[#0b1d33]">
          <h3 className="text-white text-sm font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-sky-400" />
            Detailed Analysis
          </h3>

          <div className="space-y-3">
            {questions.map((q, i) => {
              const isCorrect = answers[i] === q.answer;
              const isOpen = openIndex === i;

              return (
                <div
                  key={i}
                  className={`rounded-lg border text-sm
                  ${isCorrect ? "border-green-500/30" : "border-red-500/30"}`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex justify-between p-3 text-left"
                  >
                    <p className="text-gray-200">{i + 1}. {q.question}</p>
                    <ChevronDown className={`w-4 h-4 ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  {isOpen && (
                    <div className="px-3 pb-3 text-xs space-y-2">
                      <p className={isCorrect ? "text-green-400" : "text-red-400"}>
                        Your: {answers[i] !== undefined ? q.options[answers[i]] : "Skipped"}
                      </p>

                      {!isCorrect && (
                        <p className="text-sky-400">
                          Correct: {q.options[q.answer]}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 🔹 FOOTER */}
        <div className="flex gap-2 p-3 border-t border-slate-700 bg-[#0b1d33]">
          <button
            onClick={() => window.location.reload()}
            className="flex-1 bg-slate-800 text-white py-2 rounded-lg text-sm"
          >
            Retry
          </button>

          <button
            onClick={() => navigate("/")}
            className="flex-1 bg-sky-600 text-white py-2 rounded-lg text-sm"
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Result;