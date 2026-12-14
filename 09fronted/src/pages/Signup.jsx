import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation, NavLink } from "react-router-dom";
import { clearAuthError, registerUser } from "../authSlice";
import { AlertCircle, CheckCircle2, Code2, Eye, EyeOff } from "lucide-react";
import GoogleAuthButton from "../Components/GoogleAuthButton";

const signupSchema = z.object({
  firstName: z.string().min(3, "First name must be at least 3 characters").max(20, "Max 20 characters"),
  emailId: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Include at least one uppercase letter")
    .regex(/[a-z]/, "Include at least one lowercase letter")
    .regex(/[0-9]/, "Include at least one number")
    .regex(/[^A-Za-z0-9]/, "Include at least one special symbol"),
});

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/";
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });

  const passwordValue = watch("password", "");

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  const onSubmit = (data) => {
    dispatch(registerUser(data));
  };

  const passwordRules = [
    { label: "8+ characters", ok: passwordValue.length >= 8 },
    { label: "Uppercase", ok: /[A-Z]/.test(passwordValue) },
    { label: "Lowercase", ok: /[a-z]/.test(passwordValue) },
    { label: "Number", ok: /[0-9]/.test(passwordValue) },
    { label: "Symbol", ok: /[^A-Za-z0-9]/.test(passwordValue) },
  ];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#111827]/95 border border-white/10 rounded-2xl p-8 shadow-2xl">
        <div className="flex items-center justify-center gap-2.5 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-white">AceCode</span>
            <span className="block text-[10px] uppercase tracking-widest text-indigo-400 font-semibold">
              DSA Studio
            </span>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white text-center">Create your account</h2>
        <p className="text-sm text-slate-400 text-center mt-1 mb-6">
          Start practicing 108+ DSA challenges across 18 topics.
        </p>

        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">First Name</label>
            <input
              type="text"
              placeholder="Rahul"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0b101b] border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
                errors.firstName ? "border-rose-500" : "border-white/10"
              }`}
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className="text-rose-400 text-xs mt-1">{errors.firstName.message}</p>
            )}
          </div>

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
                placeholder="Create a strong password"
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
            <div className="flex flex-wrap gap-1.5 mt-2">
              {passwordRules.map((rule) => (
                <span
                  key={rule.label}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] border ${
                    rule.ok
                      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                      : "bg-white/5 text-slate-400 border-white/10"
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {rule.label}
                </span>
              ))}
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
                Creating account...
              </>
            ) : (
              "Create Account"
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
          Already have an account?{" "}
          <NavLink
            to="/login"
            state={{ from: redirectTo }}
            className="text-indigo-400 hover:text-indigo-300 font-medium"
          >
            Sign in
          </NavLink>
        </p>
      </div>
    </div>
  );
}

export default Signup;
