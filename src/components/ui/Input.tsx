import { type InputHTMLAttributes, type ReactNode, forwardRef } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", icon, error, ...props }, ref) => {
    return (
      <div className="relative w-full">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          className={[
            "w-full rounded-lg border bg-white py-2 text-sm font-normal text-slate-900 placeholder:text-slate-400 disabled:opacity-50 outline-none transition-all",
            icon ? "pl-9 pr-3" : "px-3",
            error
              ? "border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500"
              : "border-slate-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500",
            className,
          ].join(" ")}
          {...props}
        />
      </div>
    );
  }
);

Input.displayName = "Input";
