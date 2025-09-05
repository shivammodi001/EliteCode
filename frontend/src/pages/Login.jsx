import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, NavLink } from "react-router";
import { loginUser } from "../authSlice";
import { useEffect, useState } from "react";
import { LogIn, Lock, Mail, Code2 } from "lucide-react";

const loginSchema = z.object({
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is too weak"),
});

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    dispatch(loginUser(data));
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Hacker animated background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,255,128,0.1),_transparent_60%)]">
        <div className="absolute inset-0 animate-pulse bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] opacity-40" />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-neutral-900/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-neutral-800">
        {/* Logo + Title */}
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-green-400 to-purple-600">
              <Code2 className="text-white h-6 w-6" />
            </div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-green-400 to-purple-500 bg-clip-text text-transparent">
              EliteCode
            </h1>
          </div>
          <h2 className="text-lg font-semibold">Welcome Back</h2>
          <p className="text-gray-400 text-sm mb-6">
            Enter your credentials to continue
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-400 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email"
                className={`w-full px-4 py-2 rounded-lg bg-neutral-800 border ${
                  errors.emailId ? "border-red-500" : "border-neutral-700"
                } focus:outline-none focus:ring-2 focus:ring-green-500`}
                {...register("emailId")}
              />
              <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
            {errors.emailId && (
              <p className="text-red-500 text-xs mt-1">
                {errors.emailId.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className={`w-full px-4 py-2 rounded-lg bg-neutral-800 border ${
                  errors.password ? "border-red-500" : "border-neutral-700"
                } focus:outline-none focus:ring-2 focus:ring-green-500`}
                {...register("password")}
              />
              <button
                type="button"
                className="absolute right-10 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-green-500 to-purple-600 hover:opacity-90 transition-all font-semibold shadow-lg flex items-center justify-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="animate-spin border-2 border-white/30 border-t-white rounded-full w-4 h-4"></span>
                Logging in...
              </>
            ) : (
              <>
                <LogIn className="h-5 w-5" />
                Login
              </>
            )}
          </button>
        </form>

        {/* Redirect */}
        <p className="text-center text-gray-500 mt-6 text-sm">
          Don’t have an account?{" "}
          <NavLink
            to="/signup"
            className="text-green-400 hover:underline font-medium"
          >
            Sign Up
          </NavLink>
        </p>
      </div>
    </div>
  );
}

export default Login;
