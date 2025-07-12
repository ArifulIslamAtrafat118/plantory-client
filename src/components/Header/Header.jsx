import { Link, NavLink, useNavigate } from "react-router";
import { useEffect, useRef, useState } from "react";
import { FiLogOut } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { BsSun, BsMoon } from "react-icons/bs";
import { motion, AnimatePresence, convertOffsetToTimes } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { Tooltip } from "react-tooltip";

// const user = {
//   photoURL: "https://i.pravatar.cc/40",
// };

const Header = () => {
  const { currentUser, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItems = [
    { name: "Home", path: "/", icon: "🏠" },
    { name: "Explore Gardeners", path: "/explore-gardeners", icon: "🌿" },
    { name: "Browse Tips", path: "/browse-tips", icon: "📚" },
    {
      name: "Share a Garden Tip",
      path: "/tip/share",
      icon: "➕",
      private: true,
    },
    { name: "My Tips", path: "/my-tips", icon: "📝", private: true },
  ];

  return (
    <header className="bg-green-100 dark:bg-gray-900 shadow-md sticky top-0 z-50 pt-2">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-green-600">
          🌿 <span className="text-green-600">Plantory</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-black dark:text-white">
          {navItems.map(
            ({ name, path, private: isPrivate }) =>
              (!isPrivate || currentUser) && (
                <NavLink
                  to={path}
                  key={path}
                  className={({ isActive }) =>
                    isActive
                      ? "nav-link pb-2 border-b-1 border-green-600"
                      : "nav-link pb-2"
                  }
                >
                  {name}
                </NavLink>
              )
          )}
          <button onClick={toggleTheme} className="ml-2 cursor-pointer">
            {darkMode ? <BsSun size={18} /> : <BsMoon size={18} />}
          </button>
          {!currentUser ? (
            <NavLink
              to="/sign-in"
              className="ml-4 bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded"
            >
              SignIn / SignUp
            </NavLink>
          ) : (
            <div className="relative ml-4" ref={dropdownRef}>
              <a
              data-tooltip-id="userImage"
              data-tooltip-content={currentUser.displayName}
              data-tooltip-variant="success"
              className=""
            >
              <img
                src={currentUser.photoURL}
                alt="User"
                className="w-9 h-9 rounded-full border-2 border-green-500 cursor-pointer"
                onClick={() => setIsDropdownOpen((prev) => !prev)}
              />
            </a>
            <Tooltip id="userImage" place="bottom-end" />
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-gray-800 border rounded shadow-md p-3 z-10">
                  <p className="text-sm text-gray-700 dark:text-white mb-2">
                    👤 {currentUser.displayName}
                  </p>
                  <button
                    onClick={handleLogout}
                    className="flex items-center text-sm text-red-600 hover:text-red-800"
                  >
                    <FiLogOut className="mr-2" /> Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-700 dark:text-white"
        >
          {menuOpen ? (
            <HiOutlineX size={26} className="dark:text-white" />
          ) : (
            <HiOutlineMenuAlt3 size={26} className="dark:text-white" />
          )}
        </button>
      </div>

      {/* Mobile Slide Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-gray-900 dark:bg-black text-white w-3/4 sm:w-1/2 md:hidden shadow-lg p-6"
          >
            {currentUser ? (
              <div className="flex items-center mb-6">
                <img
                  src={currentUser.photoURL}
                  alt="user"
                  className="w-10 h-10 rounded-full mr-3 border-2 border-green-400"
                />
                <div>
                  <p className="font-semibold">{currentUser.displayName}</p>
                  <p className="text-xs text-gray-300">{currentUser.email}</p>
                </div>
              </div>
            ) : (
              <div className="mb-8"></div>
            )}

            <ul className="space-y-4 flex flex-col ">
              {navItems.map(
                ({ name, path, icon, private: isPrivate }) =>
                  (!isPrivate || currentUser) && (
                    <li key={path} className="">
                      <NavLink
                        to={path}
                        className={({ isActive }) =>
                          isActive
                            ? "flex items-center gap-3 hover:text-green-400 transition bg-black dark:bg-gray-800"
                            : "flex items-center gap-3 hover:text-green-400 transition"
                        }
                        onClick={() => setMenuOpen(false)}
                      >
                        <span>{icon}</span> {name}
                      </NavLink>
                    </li>
                  )
              )}
            </ul>

            <div className="mt-6">
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 text-sm hover:text-green-400"
              >
                {darkMode ? <BsSun /> : <BsMoon />}
                {darkMode ? "Light" : "Dark"}
              </button>
            </div>

            <div className="mt-6">
              {currentUser ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-sm text-red-400 hover:text-red-600"
                >
                  <FiLogOut /> Logout
                </button>
              ) : (
                <NavLink
                  to="/sign-in"
                  className=" bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded"
                >
                  SignIn / SignUp
                </NavLink>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
