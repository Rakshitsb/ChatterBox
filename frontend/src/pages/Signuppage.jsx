import React, { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { Mail, User, Lock, Loader2 } from 'lucide-react';
import toast from "react-hot-toast";

const Signuppage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { signup, isSigningUp } = useAuthStore();
  
  const validateForm = () => { 
    if (!form.name.trim()) return toast.error("Full name is required");
    if (!form.email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(form.email)) return toast.error("Invalid email format");
    if (!form.password) return toast.error("Password is required");
    if (form.password.length < 6) return toast.error("Password must be at least 6 characters");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm() === true) signup(form);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#3c0d99] p-4">
      <div className="flex flex-col lg:flex-row w-full max-w-4xl bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Image Section (Hidden on small screens) */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-gray-200 p-6">
          <img src="/ss.svg" alt="Signup" className="max-w-xs" />
        </div>

        {/* Form Section */}
        <div className="w-full lg:w-1/2 p-6 md:p-8 flex flex-col justify-center ">
          <h2 className="text-2xl font-semibold text-gray-700 text-center">Sign Up</h2>
          <form className="mt-6 space-y-4">
            <div>
              <label className="block text-gray-700 flex items-center gap-2">
                <User /> Username
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 mt-2 bg-gray-100 border border-gray-300 rounded-md outline-none focus:border-blue-500 focus:bg-white transition"
                placeholder="Enter your username"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-gray-700 flex items-center gap-2">
                <Mail /> Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 mt-2 bg-gray-100 border border-gray-300 rounded-md outline-none focus:border-blue-500 focus:bg-white transition"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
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
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition flex items-center justify-center gap-2"
              disabled={isSigningUp}
            >
              {isSigningUp ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>
          <p className="mt-4 text-center text-gray-600">
            Already have an account?{' '}
            <a href="/login" className="text-blue-500 hover:underline">
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signuppage;
