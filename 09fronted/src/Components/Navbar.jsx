import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../authSlice";
import { Code2, Layers, LayoutGrid, LogIn, LogOut, ShieldCheck, User, UserPlus } from "lucide-react";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
      isActive
        ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
        : "text-slate-300 hover:text-white hover:bg-white/5"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b101b]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <NavLink to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-lg tracking-tight text-white">AceCode</span>
              <span className="hidden sm:block text-[10px] uppercase tracking-widest text-indigo-400 font-semibold">
                DSA Studio
              </span>
            </div>
          </NavLink>

          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" end className={navLinkClass}>
              <LayoutGrid className="w-4 h-4" />
              Problems
            </NavLink>
            <NavLink to="/topics" className={navLinkClass}>
              <Layers className="w-4 h-4" />
              Topics
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/profile" className={navLinkClass}>
                <User className="w-4 h-4" />
                Progress
              </NavLink>
            )}
            {user?.role === "admin" && (
              <NavLink to="/admin" className={navLinkClass}>
                <ShieldCheck className="w-4 h-4" />
                Admin
              </NavLink>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="md:hidden flex items-center gap-1">
            <NavLink to="/topics" className="btn btn-ghost btn-sm text-slate-300">
              Topics
            </NavLink>
          </div>

          {isAuthenticated ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer transition-colors"
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user?.firstName || "User"}
                    className="w-7 h-7 rounded-full object-cover border border-white/15"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white uppercase">
                    {user?.firstName?.[0] || "U"}
                  </div>
                )}
                <div className="hidden sm:block text-left">
                  <div className="text-sm font-medium text-white leading-none">
                    {user?.firstName || "User"}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 capitalize">
                    {user?.role || "learner"}
                  </div>
                </div>
              </div>
              <ul
                tabIndex={0}
                className="mt-2 p-2 shadow-2xl menu menu-sm dropdown-content bg-[#111827] border border-white/10 rounded-xl w-52 text-slate-200"
              >
                <li className="px-3 py-1.5 text-xs text-slate-400 border-b border-white/10 mb-1 truncate">
                  {user?.emailId}
                </li>
                <li>
                  <NavLink to="/profile" className="rounded-lg">
                    <User className="w-4 h-4" /> My Progress &amp; History
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/topics" className="rounded-lg">
                    <Layers className="w-4 h-4" /> Topic Sections
                  </NavLink>
                </li>
                {user?.role === "admin" && (
                  <li>
                    <NavLink to="/admin" className="rounded-lg text-amber-300">
                      <ShieldCheck className="w-4 h-4" /> Admin Console
                    </NavLink>
                  </li>
                )}
                <li className="mt-1 border-t border-white/10 pt-1">
                  <button
                    onClick={handleLogout}
                    className="rounded-lg text-rose-400 hover:bg-rose-500/10"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <NavLink
                to="/login"
                state={{ from: location.pathname }}
                className="btn btn-sm h-9 px-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign In
              </NavLink>
              <NavLink
                to="/signup"
                state={{ from: location.pathname }}
                className="btn btn-sm h-9 px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 border-0 text-white font-semibold gap-1.5"
              >
                <UserPlus className="w-3.5 h-3.5" />
                Sign Up
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
