import React, { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "ghost" | "primary";
  size?: "sm" | "md" | "lg"; // ✅ tambahin size di sini
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "default",
  size = "md",
  className = "",
  ...props
}) => {
  const base = "rounded-md font-medium transition-colors";

  // styling untuk variant
  const variants = {
    default: "bg-gray-200 hover:bg-gray-300",
    ghost: "bg-transparent hover:bg-gray-100",
    primary: "bg-blue-600 text-white hover:bg-blue-500",
  };

  // styling untuk size
  const sizes = {
    sm: "px-2 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
