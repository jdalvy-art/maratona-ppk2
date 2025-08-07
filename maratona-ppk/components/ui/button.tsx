import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
}

export function Button({ className = "", ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={\`px-4 py-2 rounded-md font-medium transition-colors \${className}\`}
    />
  );
}
