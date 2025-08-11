import React, { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { Mail, Lock, Loader2 } from 'lucide-react';
import toast from "react-hot-toast";

const Loginpage = () => {
  const [formdata, setformData] = useState({
    email: "",
    password: "",
  });

  const { login, isLoggingIn } = useAuthStore();

  const validateForm = () => {
    if (!formdata.email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(formdata.email)) return toast.error("Invalid email format");
    if (!formdata.password) return toast.error("Password is required");
    if (formdata.password.length < 6) return toast.error("Password must be at least 6 characters");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm() === true) login(formdata);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#3c0d99] p-4">
      <div className="flex flex-col  lg:flex-row w-full max-w-4xl bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Image Section (Hidden on small screens) */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-gray-200 p-6">
          <img src="/login.svg" alt="Login" className="max-w-xs" />
        </div>

        {/* Form Section */}
        <div className="w-full lg:w-1/2 p-6 md:p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold text-gray-700 text-center">Login</h2>
          <form className="mt-6 space-y-4">
            <div>
              <label className="block text-gray-700 flex items-center gap-2">
                <Mail /> Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 mt-2 bg-gray-100 border border-gray-300 rounded-md outline-none focus:border-blue-500 focus:bg-white transition"
                placeholder="Enter your email"
                value={formdata.email}
                onChange={(e) => setformData({ ...formdata, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-gray-700 flex items-center gap-2">
                <Lock /> Password
              </label>
              <input
                type="password"
                className="w-full px-4 py-2 mt-2 bg-gray-100 border border-gray-300 rounded-md outline-none focus:border-blue-500 focus:bg-white transition"
                placeholder="Enter your password"
                value={formdata.password}
                onChange={(e) => setformData({ ...formdata, password: e.target.value })}
              />
            </div>
            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition flex items-center justify-center gap-2"
              disabled={isLoggingIn}
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Login"
              )}
            </button>
          </form>
          <p className="mt-4 text-center text-gray-600">
            Don't have an account?{' '}
            <a href="/signup" className="text-blue-500 hover:underline">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Loginpage;