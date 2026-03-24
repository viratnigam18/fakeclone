"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface InputFieldProps {
  type: string;
  placeholder: string;
  icon: LucideIcon;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  id: string;
}

export default function InputField({
  type,
  placeholder,
  icon: Icon,
  value,
  onChange,
  id,
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div
      className={`relative flex items-center rounded-xl border transition-all duration-300 ease-in-out bg-white ${
        isFocused
          ? "border-blue-500 shadow-[0_0_0_3px_rgba(59,130,246,0.1)]"
          : "border-gray-200 hover:border-gray-300"
      }`}
    >
      <div className="absolute left-4 flex items-center pointer-events-none">
        <Icon
          className={`w-[18px] h-[18px] transition-colors duration-300 ${
            isFocused ? "text-blue-500" : "text-gray-400"
          }`}
          strokeWidth={1.8}
        />
      </div>

      <input
        id={id}
        type={inputType}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`w-full py-3 pl-12 text-sm font-medium text-gray-700 placeholder-gray-400 bg-transparent outline-none transition-all duration-300 ${
          isPassword ? "pr-12" : "pr-4"
        }`}
        autoComplete={isPassword ? "current-password" : "email"}
      />

      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 flex items-center text-gray-400 hover:text-blue-500 transition-colors duration-200"
          tabIndex={-1}
        >
          {showPassword ? (
            <EyeOff className="w-[18px] h-[18px]" strokeWidth={1.8} />
          ) : (
            <Eye className="w-[18px] h-[18px]" strokeWidth={1.8} />
          )}
        </button>
      )}
    </div>
  );
}
