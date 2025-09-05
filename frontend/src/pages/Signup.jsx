import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, NavLink } from "react-router";
import { registerUser } from "../authSlice";
import { Shield, Zap, Code2 } from "lucide-react";

const signupSchema = z.object({
  firstName: z.string().min(3, "Minimum character should be 3"),
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is too weak"),
});

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    dispatch(registerUser(data));
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Animated hacker background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,255,128,0.1),_transparent_60%)]">
        <div className="absolute inset-0 animate-pulse bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] opacity-40" />
      </div>

      {/* Signup Card */}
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
          <h2 className="text-lg font-semibold">Join the Elite</h2>
          <p className="text-gray-400 text-sm mb-6">
            Master coding challenges and level up your skills
          </p>

          {/* Features */}
          <div className="flex gap-6 mb-8 text-sm">
            <div className="flex flex-col items-center">
              <Shield className="text-green-400 h-5 w-5 mb-1" />
              <span className="text-gray-400">Secure</span>
            </div>
            <div className="flex flex-col items-center">
              <Zap className="text-purple-400 h-5 w-5 mb-1" />
              <span className="text-gray-400">Fast</span>
            </div>
            <div className="flex flex-col items-center">
              <Code2 className="text-green-300 h-5 w-5 mb-1" />
              <span className="text-gray-400">Smart</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* First Name */}
          <div>
            <label className="block text-sm font-medium mb-1">First Name</label>
            <input
              type="text"
              placeholder="Enter your first name"
              className={`w-full px-4 py-2 rounded-lg bg-neutral-800 border ${
                errors.firstName ? "border-red-500" : "border-neutral-700"
              } focus:outline-none focus:ring-2 focus:ring-green-500`}
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className="text-red-500 text-xs mt-1">
                {errors.firstName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              className={`w-full px-4 py-2 rounded-lg bg-neutral-800 border ${
                errors.emailId ? "border-red-500" : "border-neutral-700"
              } focus:outline-none focus:ring-2 focus:ring-green-500`}
              {...register("emailId")}
            />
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
                placeholder="Create a strong password"
                className={`w-full px-4 py-2 rounded-lg bg-neutral-800 border ${
                  errors.password ? "border-red-500" : "border-neutral-700"
                } focus:outline-none focus:ring-2 focus:ring-green-500`}
                {...register("password")}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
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
            className="w-full py-3 rounded-lg bg-gradient-to-r from-green-500 to-purple-600 hover:opacity-90 transition-all font-semibold shadow-lg"
            disabled={loading}
          >
            {loading ? "Signing Up..." : "Create Account →"}
          </button>
        </form>

        {/* Redirect */}
        <p className="text-center text-gray-500 mt-6 text-sm">
          Already have an account?{" "}
          <NavLink
            to="/login"
            className="text-green-400 hover:underline font-medium"
          >
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
}

export default Signup;
