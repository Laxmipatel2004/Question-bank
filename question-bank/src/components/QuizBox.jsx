import { useState } from "react";
import { ChevronRight, ChevronLeft, CheckCircle } from "lucide-react";

const QuizBox = ({ questions, setShowResult, setAnswers }) => {
  const [index, setIndex] = useState(0);
  const [localAns, setLocalAns] = useState([]);

  const selectOption = (i) => {
    const arr = [...localAns];
    arr[index] = i;
    setLocalAns(arr);
  };

  const submitQuiz = () => {
    setAnswers(localAns);
    setShowResult(true);
  };

  const currentQ = questions[index];
  const progress = ((index + 1) / questions.length) * 100;

  return (
    <div className="w-full mt-20 sm:mt-24 md:mt-28 px-3 sm:px-4 md:px-0 max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-400">

      {/* Progress Bar */}
      <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-sky-400 to-blue-600 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 bg-[#112a46]/80 backdrop-blur-md rounded-2xl shadow-2xl p-4 sm:p-5 md:p-6 border border-slate-700/50 relative overflow-hidden">

        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-40 h-40 sm:w-64 sm:h-64 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 sm:-mr-20 sm:-mt-20 pointer-events-none"></div>

        <div className="relative z-10">
          {/* Question */}
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-6 leading-relaxed">
            <span className="text-sky-400 text-base sm:text-lg mr-2 font-mono">
              {String(index + 1).padStart(2, "0")}.
            </span>
            {currentQ.question}
          </h2>

          {/* Options */}
          <div className="grid gap-3 sm:gap-4">
            {currentQ.options.map((op, i) => {
              const isSelected = localAns[index] === i;

              return (
                <button
                  key={i}
                  onClick={() => selectOption(i)}
                  className={`w-full text-left px-4 sm:px-5 md:px-6 py-3 sm:py-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3
                    ${
                      isSelected
                        ? "bg-sky-600/20 border-sky-500 text-white shadow-[0_0_15px_rgba(14,165,233,0.3)]"
                        : "bg-slate-800/50 border-slate-700/50 text-gray-300 hover:bg-slate-800 hover:border-slate-600"
                    }`}
                >
                  <span className="font-medium text-sm sm:text-base break-words">
                    {op}
                  </span>

                  {isSelected && (
                    <CheckCircle className="text-sky-400 w-5 h-5 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 border-t border-slate-700/50 pt-5">

            <button
              disabled={index === 0}
              onClick={() => setIndex(index - 1)}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-lg border font-medium transition
                ${
                  index === 0
                    ? "opacity-50 cursor-not-allowed border-transparent text-gray-500"
                    : "border-slate-600 text-gray-300 hover:bg-slate-800 hover:text-white"
                }`}
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            <span className="text-sm font-mono text-slate-400 bg-slate-900/50 px-3 py-1 rounded-full border border-slate-700">
              {index + 1} / {questions.length}
            </span>

            {index === questions.length - 1 ? (
              <button
                onClick={submitQuiz}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 sm:px-8 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold shadow-lg transition"
              >
                Submit Quiz
              </button>
            ) : (
              <button
                onClick={() => setIndex(index + 1)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-medium shadow-lg transition"
              >
                Next
                <ChevronRight size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizBox;