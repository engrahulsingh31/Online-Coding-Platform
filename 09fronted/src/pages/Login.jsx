import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation, NavLink } from "react-router-dom";
import { clearAuthError, loginUser } from "../authSlice";
import { useEffect, useState } from "react";
import { AlertCircle, Bot, Code2, Eye, EyeOff, Layers, Terminal, Video } from "lucide-react";
import GoogleAuthButton from "../Components/GoogleAuthButton";

const loginSchema = z.object({
  emailId: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/";
  const oauthError = new URLSearchParams(location.search).get("oauth_error");
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);
  const displayError = error || oauthError;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  const onSubmit = (data) => {
    dispatch(loginUser(data));
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex">
      {/* Left Showcase Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden border-r border-white/10 bg-gradient-to-br from-[#0f172a] via-[#090d16] to-[#111827] p-12 flex-col justify-between">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-white">AceCode</span>
            <span className="block text-xs uppercase tracking-widest text-indigo-400">DSA Studio</span>
          </div>
        </div>

        <div className="relative space-y-6 max-w-lg">
          <h1 className="text-4xl font-extrabold tracking-tight text-white leading-tight">
            Master Algorithms. <br />
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Ace Every Interview.
            </span>
          </h1>
          <p className="text-slate-400 text-base leading-relaxed">
            Practice 108+ curated coding challenges across 18 core DSA topics with real-time Judge0 code execution, AI tutoring, and step-by-step video editorials.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            {[
              { icon: Layers, title: "18 DSA Topics", desc: "Structured topic roadmaps" },
              { icon: Terminal, title: "C++ / Java / JS", desc: "Instant isolated judging" },
              { icon: Bot, title: "AI DSA Tutor", desc: "Context-aware hints & debug" },
              { icon: Video, title: "Video Editorials", desc: "Visual & HD walkthroughs" },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <item.icon className="w-5 h-5 text-indigo-400 mb-2" />
                <div className="text-sm font-semibold text-white">{item.title}</div>
                <div className="text-xs text-slate-400 mt-0.5">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative text-xs text-slate-500">
          Built for focused problem solving and technical interview readiness.
        </div>
      </div>

      {/* Right Login Card */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-[#111827]/90 border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center gap-2.5 mb-6 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white">AceCode</span>
          </div>

          <h2 className="text-2xl font-bold text-white">Welcome back</h2>
          <p className="text-sm text-slate-400 mt-1 mb-6">
            Sign in to continue solving and tracking your progress.
          </p>

          {displayError && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{displayError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0b101b] border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
                  errors.emailId ? "border-rose-500" : "border-white/10"
                }`}
                {...register("emailId")}
              />
              {errors.emailId && (
                <p className="text-rose-400 text-xs mt-1">{errors.emailId.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className={`w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[#0b101b] border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
                    errors.password ? "border-rose-500" : "border-white/10"
                  }`}
                  {...register("password")}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-200"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-rose-400 text-xs mt-1">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-60 flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-xs" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#111827] px-2.5 text-slate-500">or</span>
            </div>
          </div>

          <GoogleAuthButton redirectTo={redirectTo} />

          <p className="text-center text-sm text-slate-400 mt-6">
            Don&apos;t have an account?{" "}
            <NavLink
              to="/signup"
              state={{ from: redirectTo }}
              className="text-indigo-400 hover:text-indigo-300 font-medium"
            >
              Create account
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
