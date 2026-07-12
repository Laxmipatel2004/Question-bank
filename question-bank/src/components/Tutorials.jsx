import { useState, useEffect } from "react";
import { Star, PlayCircle, ClipboardList, Timer, StarHalf, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { useAuth } from "../context/AuthContext";

export default function Tutorials() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [fav, setFav] = useState({});
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchTutorials = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/tutorials');
        setTutorials(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchTutorials();
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-[#0b1d33] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sky-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0b1d33] px-6 py-24 font-inter">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Master Modern <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent italic">Languages</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto mb-8">
          Choose your learning path and dive into high-quality video tutorials followed by interactive quizzes.
        </p>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-sky-400 transition" />
          </div>
          <input
            type="text"
            className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition shadow-xl placeholder-gray-500"
            placeholder="Search tutorials by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tutorials
          .filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.id.toLowerCase().includes(searchQuery.toLowerCase()))
          .map((item) => (
            <div
              key={item._id || item.id}
              className="group bg-slate-900/50 backdrop-blur-sm 
                       rounded-[2rem] p-6 
                       border border-slate-700/50 hover:border-sky-500/30 
                       shadow-xl hover:shadow-sky-900/10 
                       transition duration-500 flex flex-col relative overflow-hidden"
            >
              {/* Animated Background Highlight */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-3xl group-hover:bg-sky-500/10 transition-colors pointer-events-none"></div>

              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-slate-800 rounded-2xl group-hover:bg-sky-600/10 transition duration-300">
                  <PlayCircle className="w-8 h-8 text-sky-400 group-hover:scale-110 transition" />
                </div>

                <button
                  onClick={() => setFav({ ...fav, [item.id]: !fav[item.id] })}
                  className="p-2 hover:bg-slate-700/50 rounded-full transition"
                >
                  <Star
                    className={`w-6 h-6 transition duration-300 ${fav[item.id]
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-slate-500 group-hover:text-slate-300"
                      }`}
                  />
                </button>
              </div>

              <div className="flex-grow">
                <h2 className="text-white text-2xl font-bold mb-2 group-hover:text-sky-400 transition">
                  {item.title}
                </h2>
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-6">
                  <span className="flex items-center gap-1"><Timer size={14} /> 12h Content</span>
                  <span className="flex items-center gap-1"><StarHalf size={14} className="text-yellow-500" /> 4.9</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-auto">
                <a
                  href={item.playlist}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 
                           bg-slate-800 hover:bg-slate-700
                           text-white py-3 rounded-xl 
                           text-sm font-bold transition shadow-lg shadow-black/20"
                >
                  Playlist
                </a>

                <button
                  onClick={() => {
                    if (!user) {
                      navigate('/login');
                    } else if (user.role === 'admin') {
                      alert("Admins cannot participate in quizzes.");
                    } else {
                      navigate(item.questionsPath);
                    }
                  }}
                  className="flex items-center justify-center gap-2 
                           bg-sky-600 hover:bg-sky-500 w-full
                           text-white py-3 rounded-xl 
                           text-sm font-bold transition shadow-lg shadow-sky-900/20"
                >
                  Quiz <ClipboardList size={16} />
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
