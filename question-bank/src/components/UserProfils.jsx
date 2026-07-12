import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { LogOut, Camera, Award, Target, Activity, CalendarDays, CheckCircle2 } from "lucide-react";

export default function UserProfile() {
  const { user, logout, api } = useAuth();
  const navigate = useNavigate();
  const [profileImg, setProfileImg] = useState(null);
  const [quizResults, setQuizResults] = useState([]);
  const [loadingResults, setLoadingResults] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      // Load saved image from localStorage
      const saved = localStorage.getItem(`user_profile_img_${user._id}`);
      if (saved) setProfileImg(saved);
      else if (user.profileImg) setProfileImg(user.profileImg);
      fetchQuizResults();
    }
  }, [user, navigate]);

  const fetchQuizResults = async () => {
    try {
      const { data } = await api.get('/quiz-results');
      setQuizResults(data);
    } catch (error) {
      console.error("Error fetching quiz results:", error);
    } finally {
      setLoadingResults(false);
    }
  };

  if (!user) return null;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result;
      setProfileImg(base64);
      localStorage.setItem(`user_profile_img_${user._id}`, base64);
    };
    reader.readAsDataURL(file);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Calculate stats dynamically
  const totalQuizzes = quizResults?.length || 0;
  const highestScore = totalQuizzes > 0 ? Math.max(...quizResults.map(r => r.score)) : 0;
  const averageScore = totalQuizzes > 0 ? Math.round(quizResults.reduce((acc, curr) => acc + curr.score, 0) / totalQuizzes) : 0;


  return (
    <div className="min-h-screen pt-20 pb-12 bg-[#0b1d33] relative overflow-hidden font-inter">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-600/10 rounded-full blur-[100px] pointer-events-none -mr-40 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none -ml-40 -mb-20"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* LEFT COLUMN - USER INFO */}
          <div className="w-full lg:w-1/3 space-y-8">
            {/* Main Profile Card */}
            <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-slate-700/50 flex flex-col items-center text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative mb-6">
                <div className="w-36 h-36 rounded-full p-1 bg-gradient-to-br from-sky-400 to-blue-600 shadow-[0_0_30px_rgba(14,165,233,0.3)]">
                  <img
                    src={profileImg || user.profileImg || "https://api.dicebear.com/7.x/avataaars/svg?seed=" + user.name}
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover border-4 border-slate-900 bg-slate-800"
                  />
                </div>
                <label className="absolute bottom-2 right-2 bg-sky-500 hover:bg-sky-400 text-white p-2 rounded-full cursor-pointer shadow-lg transition-transform hover:scale-110">
                  <Camera size={18} />
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
              </div>

              <h2 className="text-white text-3xl font-bold mb-1">{user.name}</h2>
              <p className="text-sky-400 font-medium mb-1">{user.profession || "Programming Learner"}</p>
              <p className="text-slate-500 text-sm mb-8">{user.email}</p>

              <button
                onClick={logout}
                className="w-full flex items-center justify-center gap-2 bg-slate-800/50 hover:bg-red-500/20 text-slate-300 hover:text-red-400 py-3 rounded-xl transition duration-300 font-medium border border-transparent hover:border-red-500/30"
              >
                <LogOut size={18} /> Sign Out
              </button>
            </div>

            {/* General Stats Summary */}
            <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-slate-700/50">
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <Activity className="text-sky-400" size={20} /> Overall Progress
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl border border-slate-700/30">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg"><Target size={20} /></div>
                    <span className="text-slate-300 font-medium">Total Quizzes</span>
                  </div>
                  <span className="text-white font-bold text-xl">{totalQuizzes}</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl border border-slate-700/30">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-yellow-500/20 text-yellow-400 rounded-lg"><Award size={20} /></div>
                    <span className="text-slate-300 font-medium">Highest Score</span>
                  </div>
                  <span className="text-white font-bold text-xl">{highestScore}%</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl border border-slate-700/30">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg"><Activity size={20} /></div>
                    <span className="text-slate-300 font-medium">Average Score</span>
                  </div>
                  <span className="text-white font-bold text-xl">{averageScore}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - QUIZ HISTORY */}
          <div className="w-full lg:w-2/3">
            <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-slate-700/50 h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-white font-bold text-2xl flex items-center gap-3">
                  <CalendarDays className="text-sky-400" size={28} /> Quiz History
                </h3>
                <span className="text-sm font-medium text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                  {quizResults.length} Attempts
                </span>
              </div>

              {loadingResults ? (
                <div className="flex-1 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sky-500"></div>
                </div>
              ) : quizResults.length > 0 ? (
                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4 max-h-[600px]">
                  {quizResults.map((result) => (
                    <div
                      key={result._id}
                      className="group bg-slate-800/40 hover:bg-slate-800 p-5 rounded-2xl border border-slate-700/50 hover:border-sky-500/30 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold border shadow-inner
                            ${result.score >= 50
                            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                            : "bg-red-500/10 border-red-500/20 text-red-400"}`
                        }>
                          {result.score}%
                        </div>
                        <div>
                          <h4 className="text-white font-bold text-lg group-hover:text-sky-300 transition-colors capitalize">
                            {result.language} Quiz
                          </h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-slate-400 text-sm flex items-center gap-1">
                              <CheckCircle2 size={14} className={result.score >= 50 ? "text-emerald-500" : "text-gray-500"} />
                              {Math.round((result.score / 100) * result.totalQuestions)} / {result.totalQuestions} Correct
                            </span>
                            <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                            <span className="text-slate-500 text-sm">
                              {formatDate(result.createdAt)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-10 border-2 border-dashed border-slate-700/50 rounded-2xl bg-slate-800/20">
                  <Target size={48} className="text-slate-600 mb-4" />
                  <h4 className="text-white font-bold text-xl mb-2">No Quizzes Taken Yet</h4>
                  <p className="text-slate-400 max-w-sm mb-6">Explore our tutorials and test your knowledge. Your results will appear here.</p>
                  <button onClick={() => navigate('/tutorials')} className="bg-sky-600 hover:bg-sky-500 text-white px-6 py-2.5 rounded-xl font-medium transition shadow-lg shadow-sky-900/20">
                    Browse Tutorials
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
