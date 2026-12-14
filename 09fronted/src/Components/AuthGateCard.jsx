import { NavLink, useLocation } from "react-router-dom";
import { Lock, LogIn, UserPlus } from "lucide-react";
import GoogleAuthButton from "./GoogleAuthButton";

function AuthGateCard({ title, description }) {
  const location = useLocation();

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 via-[#0d121d] to-cyan-500/5 p-6 sm:p-8 text-center space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 mx-auto">
        <Lock className="w-6 h-6" />
      </div>
      <div className="space-y-1.5 max-w-md mx-auto">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{description}</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <NavLink
          to="/signup"
          state={{ from: location.pathname }}
          className="btn btn-sm h-9 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 border-0 text-white font-semibold gap-1.5"
        >
          <UserPlus className="w-4 h-4" />
          Create Free Account
        </NavLink>
        <NavLink
          to="/login"
          state={{ from: location.pathname }}
          className="btn btn-sm h-9 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 gap-1.5"
        >
          <LogIn className="w-4 h-4" />
          Sign In
        </NavLink>
      </div>
      <div className="max-w-xs mx-auto pt-1">
        <GoogleAuthButton redirectTo={location.pathname} className="h-9 py-1.5" />
      </div>
      <p className="text-[11px] text-slate-500">
        Your code in the editor is saved automatically so you won&apos;t lose your work.
      </p>
    </div>
  );
}

export default AuthGateCard;
