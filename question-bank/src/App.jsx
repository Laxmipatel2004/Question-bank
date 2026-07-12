import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import QuizPage from "./components/QuizPage";
import Tutorials from "./components/Tutorials";
import Exercises from "./components/ReviewsPage";
import Teachers from "./components/Teachers";
import Footer from "./components/Footer";
import UserProfils from "./components/UserProfils";
import Login from "./components/Login";
import Register from "./components/Register";
import AdminLogin from "./components/Admin/AdminLogin";
import AdminRegister from "./components/Admin/AdminRegister";
import AdminDashboard from "./components/Admin/AdminDashboard";
import AdminProfile from "./components/Admin/AdminProfile";
import ManageTutorials from "./components/Admin/ManageTutorials";
import AddTutorial from "./components/Admin/AddTutorial";
import ManageQuestions from "./components/Admin/ManageQuestions";
import AddQuestion from "./components/Admin/AddQuestion";
import ManageReviews from "./components/Admin/ManageReviews";
import ManageUsers from "./components/Admin/ManageUsers";
import { AuthProvider } from "./context/AuthContext";

const App = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <AuthProvider>
      <Toaster position="top-center" reverseOrder={false} />
      {/* Hide Navbar on Admin pages if desired, but request said Footer. Let's keep Navbar for now or checks? 
          Usually Admin has its own Sidebar, so Navbar redundancy? 
          Let's hide Navbar for Admin too since Sidebar exists? 
          User Request: "in admin pannel footor not show" - specific about Footer. 
          Let's hide Footer only as requested.
      */}
      {!isAdminRoute && <Navbar />}

      <Routes>
        {/* ... existing routes ... */}
        <Route path="/" element={<Home />} />
        <Route path="/questions/:language" element={<QuizPage />} />
        <Route path="/tutorials" element={<Tutorials />} />
        <Route path="/reviews" element={<Exercises />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/Footer" element={<Footer />} />
        <Route path="/profile" element={<UserProfils />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/profile" element={<AdminProfile />} />
        <Route path="/admin/tutorials" element={<ManageTutorials />} />
        <Route path="/admin/tutorials/add" element={<AddTutorial />} />
        <Route path="/admin/questions" element={<ManageQuestions />} />
        <Route path="/admin/questions/add" element={<AddQuestion />} />
        <Route path="/admin/reviews" element={<ManageReviews />} />
        <Route path="/admin/users" element={<ManageUsers />} />
      </Routes>

      {!isAdminRoute && <Footer />}

    </AuthProvider>
  );
};

export default App;
