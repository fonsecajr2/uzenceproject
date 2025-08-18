import React from "react";

export interface InputFieldProps {
  id?: string;
  type?: "text" | "password" | "email";
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const InputField: React.FC<InputFieldProps> = ({
  id,
  type = "text",
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
}) => {
  const sizes = {
    sm: "px-2 py-1 text-sm",
    md: "px-[10px] py-[11px] text-xs",
    lg: "px-4 py-3 text-lg",
  };

  const variants = {
    filled: "bg-gray-100 border-2 border-gray-300",
    outlined: "bg-white border-2 border-indigo-400",
    ghost: "bg-transparent border-2 border-transparent",
  };

  return (
    <div className="flex flex-col gap-1 w-fit max-w-[240px]">
      <div className="relative w-full">
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder || " "}
          disabled={disabled}
          className={`peer rounded focus:outline-none w-full transition-all
            ${sizes[size]} 
            ${variants[variant]} 
            ${invalid ? "border-red-500" : ""}
            ${disabled ? "opacity-50 cursor-not-allowed" : ""}
          `}
        />
        {label && (
          <label
            htmlFor={id}
            className={`absolute left-2 -top-2 text-xs font-bold px-1 transition-all
              ${invalid ? "text-red-500 bg-white" : "text-indigo-400 bg-white"}
              peer-placeholder-shown:top-0 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:bg-transparent
              peer-focus:-top-2 peer-focus:text-indigo-400 peer-focus:bg-white
            `}
          >
            {label}
          </label>
        )}
      </div>

      {!invalid && helperText && (
        <span className="text-xs text-gray-500">{helperText}</span>
      )}
      {invalid && errorMessage && (
        <span className="text-xs text-red-500">{errorMessage}</span>
      )}
    </div>
  );
};
