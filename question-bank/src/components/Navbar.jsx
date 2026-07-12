import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, User, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setAccountOpen(false);
    setOpen(false);
    navigate('/login');
  };

  const isActive = (path) =>
    location.pathname === path
      ? "text-sky-400 font-semibold"
      : "text-gray-300 hover:text-sky-400 transition";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0b1d33]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
          LearnHub
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <li><Link to="/" className={isActive("/")}>Home</Link></li>
          <li><Link to="/tutorials" className={isActive("/tutorials")}>Tutorials</Link></li>
          <li><Link to="/reviews" className={isActive("/reviews")}>Reviews</Link></li>

          {/* Account Dropdown */}
          <li className="relative">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setAccountOpen(!accountOpen)}
                  className="flex items-center gap-2 text-gray-200 hover:text-white transition"
                >
                  <img
                    src={user.profileImg || `https://ui-avatars.com/api/?name=${user.name || 'User'}&background=random`}
                    alt="Avatar"
                    className="w-8 h-8 rounded-full border border-gray-600"
                  />
                  <span>{(user.name || "User").split(' ')[0]}</span>
                  <ChevronDown size={16} />
                </button>

                {accountOpen && (
                  <div className="absolute right-0 mt-3 w-48 bg-[#112a46] border border-gray-700 rounded-xl shadow-2xl overflow-hidden py-1 animate-in fade-in zoom-in-95 duration-200">
                    <div className="px-4 py-2 border-b border-gray-700">
                      <p className="text-xs text-gray-400">Signed in as</p>
                      <p className="text-sm font-bold text-white truncate">{user.email}</p>
                    </div>

                    {user.role === 'admin' && (
                      <Link
                        to="/admin/dashboard"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:bg-sky-600/20 hover:text-sky-400 transition"
                      >
                        <LayoutDashboard size={16} /> Dashboard
                      </Link>
                    )}

                    <Link
                      to={user.role === 'admin' ? '/admin/profile' : '/profile'}
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:bg-sky-600/20 hover:text-sky-400 transition"
                    >
                      <User size={16} /> Profile
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-gray-300 hover:text-white font-medium transition">
                  Login
                </Link>
                <Link to="/register" className="bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 rounded-full font-medium transition shadow-lg shadow-sky-600/20">
                  Get Started
                </Link>
              </div>
            )}

          </li>
        </ul>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-300 hover:text-sky-400"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0b1d33] border-t border-gray-800 absolute w-full left-0 top-16 shadow-xl">
          <ul className="flex flex-col space-y-2 p-4 text-sm font-medium">
            <li>
              <Link onClick={() => setOpen(false)} to="/" className={`block p-3 rounded-lg ${location.pathname === '/' ? 'bg-sky-600/20 text-sky-400' : 'text-gray-300'}`}>
                Home
              </Link>
            </li>
            <li>
              <Link onClick={() => setOpen(false)} to="/tutorials" className={`block p-3 rounded-lg ${location.pathname === '/tutorials' ? 'bg-sky-600/20 text-sky-400' : 'text-gray-300'}`}>
                Tutorials
              </Link>
            </li>
            <li>
              <Link onClick={() => setOpen(false)} to="/reviews" className={`block p-3 rounded-lg ${location.pathname === '/reviews' ? 'bg-sky-600/20 text-sky-400' : 'text-gray-300'}`}>
                Reviews
              </Link>
            </li>

            <li className="border-t border-gray-800 pt-2 mt-2">
              {user ? (
                <>
                  <div className="flex items-center gap-3 p-3">
                    <img
                      src={user.profileImg || `https://ui-avatars.com/api/?name=${user.name || 'User'}&background=random`}
                      alt="Avatar"
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="text-white font-semibold">{user.name || "User"}</p>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                  </div>
                  {user.role === 'admin' && (
                    <Link onClick={() => setOpen(false)} to="/admin/dashboard" className="block p-3 text-gray-300 hover:text-white">
                      Admin Dashboard
                    </Link>
                  )}
                  <Link
                    onClick={() => setOpen(false)}
                    to={user.role === 'admin' ? '/admin/profile' : '/profile'}
                    className="block p-3 text-gray-300 hover:text-white"
                  >
                    Profile
                  </Link>
                  <button onClick={handleLogout} className="block w-full text-left p-3 text-red-400 hover:text-red-300">
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2 p-2">
                  <Link onClick={() => setOpen(false)} to="/login" className="block w-full text-center p-3 border border-gray-700 rounded-lg text-white">
                    Login
                  </Link>
                  <Link onClick={() => setOpen(false)} to="/register" className="block w-full text-center p-3 bg-sky-600 rounded-lg text-white">
                    Sign Up
                  </Link>
                </div>
              )}
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

