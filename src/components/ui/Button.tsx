import type { ButtonHTMLAttributes } from "react";
import { forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", ...props }, ref) => {
    const baseClass = "inline-flex items-center justify-center font-medium disabled:opacity-50 disabled:pointer-events-none transition-colors";
    
    const sizeClasses = {
      sm: "px-3 py-1.5 text-xs rounded-md",
      md: "px-4 py-2 text-sm rounded-lg",
      lg: "px-5 py-2.5 text-base rounded-xl",
    };

    const variantClasses = {
      primary: "border border-sky-600 bg-sky-600 text-white hover:bg-sky-700 shadow-sm",
      secondary: "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 shadow-sm",
      danger: "border border-red-600 bg-red-600 text-white hover:bg-red-700 shadow-sm",
      ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent",
    };

    const classes = [
      baseClass,
      sizeClasses[size],
      variantClasses[variant],
      className,
    ].filter(Boolean).join(" ");

    return (
      <button ref={ref} className={classes} {...props} />
    );
  }
);

Button.displayName = "Button";
