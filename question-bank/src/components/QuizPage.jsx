import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from 'axios';
import Sidebar from "./Sidebar";
import QuizBox from "./QuizBox";
import Result from "./Result";
import { useAuth } from "../context/AuthContext";

const QuizPage = () => {
  const { language } = useParams();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedTopic, setSelectedTopic] = useState(null); // Keep if keeping sidebar logic, but API simplifies topics
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (user.role === 'admin') {
      navigate('/admin/dashboard');
    }
  }, [user, navigate]);

  // Fetch questions when language changes
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        // Find tutorial ID from lowercase language param if needed, or pass directly
        // For now assuming param matches tutorial id in DB (e.g. 'html', 'c', 'python')
        const { data } = await axios.get(`http://localhost:5000/api/questions?language=${language}`);
        setQuestions(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching questions", error);
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [language]);

  if (!user || user.role === 'admin') return null;

  if (loading) return <div className="text-white text-center mt-20">Loading Questions...</div>;
  if (!questions || questions.length === 0) return <div className="text-white text-center mt-20">No Questions Found for {language}</div>;

  return (
    <div className="flex h-screen bg-[#0b1d33]">
      {/* Sidebar logic might need adjustment if questions are not grouped by sub-topic in DB yet. 
           For this refactor, we will pass ALL questions for the language to QuizBox or allow simpler view.
           If Sidebar expects topics, we might need to group questions by a 'topic' field if removed.
           But request was simple manage pages. Let's simplify QuizPage to just show the quiz for the language.
        */}

      <div className="flex-1 p-6 flex justify-center items-center">
        {!showResult ? (
          <QuizBox
            questions={questions}
            setShowResult={setShowResult}
            setAnswers={setAnswers}
          />
        ) : (
          <Result
            questions={questions}
            answers={answers}
            language={language}
          />
        )}
      </div>
    </div>
  );
};

export default QuizPage;


