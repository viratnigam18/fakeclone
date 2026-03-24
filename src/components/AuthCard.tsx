"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LogIn, Mail, Lock, ArrowRight } from "lucide-react";
import InputField from "./InputField";
import GradientButton from "./GradientButton";

export default function AuthCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
      className="w-full max-w-md mx-auto"
    >
      <div className="relative bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8 sm:p-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <LogIn className="w-7 h-7 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <h2 className="text-3xl font-bold text-[#7180F6] mb-1">
                Sign In
              </h2>
              <p className="text-sm font-medium text-gray-500">
                Access your health insights
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Email Address
            </label>
            <InputField
              id="email"
              type="email"
              placeholder="your.email@example.com"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Password
            </label>
            <InputField
              id="password"
              type="password"
              placeholder="Enter your password"
              icon={Lock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Remember me + Forgot password */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-4 h-4 rounded border-2 border-gray-300 peer-checked:border-purple-500 peer-checked:bg-purple-500 transition-all duration-200 flex items-center justify-center">
                  {rememberMe && (
                    <svg
                      className="w-2.5 h-2.5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-sm font-medium text-gray-600">
                Remember me
              </span>
            </label>

            <a
              href="#"
              className="text-sm font-semibold text-[#8B5CF6] hover:text-purple-700 transition-colors duration-200"
            >
              Forgot password?
            </a>
          </div>

          {/* Submit button */}
          <div className="pt-2">
            <GradientButton type="submit">
              Sign In
              <ArrowRight className="w-[18px] h-[18px] ml-1" strokeWidth={2.5} />
            </GradientButton>
          </div>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center border-t border-gray-100 pt-8">
          <p className="text-sm text-gray-500 mb-2">
            New to Virat AI Company?
          </p>
          <p className="text-sm font-medium text-gray-600">
            Don't have an account?{" "}
            <a
              href="#"
              className="font-semibold text-[#8B5CF6] hover:text-purple-700 transition-colors"
            >
              Sign up for free
            </a>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
