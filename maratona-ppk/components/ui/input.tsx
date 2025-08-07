import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      {...props}
      className={\`border border-gray-300 rounded-md px-4 py-2 w-full \${className}\`}
    />
  );
}
