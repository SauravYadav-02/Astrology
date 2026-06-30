import React, { useState } from "react";

const FormValidation = ({
  type,
  label,
  minLength,
  maxLength,
  required,
  valueSate,
  onChange,
  plsh,
  min,
  max,
  options,
  name,
}) => {
  const [currentValue, setCurrentValue] = useState(valueSate || "");
  const [error, setError] = useState("");

  const validate = (val) => {
    if (type === "text") {
      if (minLength && val.length < minLength)
        return `Minimum ${minLength} characters required`;
      if (maxLength && val.length > maxLength)
        return `Maximum ${maxLength} characters allowed`;
    }

    if (type === "number") {
      const numberVal = Number(val);
      if (isNaN(numberVal)) return "Must be a number";
      if (min !== undefined && numberVal < min) return `Minimum value is ${min}`;
      if (max !== undefined && numberVal > max) return `Maximum value is ${max}`;
    }

    if (type === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(val)) {
        return "Please enter a valid email address";
      }
    }

    return "";
  };

  const handleChange = (e) => {
    const val = e.target.value;
    setCurrentValue(val);
    setError(validate(val));
    if (onChange) onChange(val);
  };

  // Radio buttons
  if (type === "radio" && options && options.length > 0) {
    return (
      <div className="mb-4">
        <p className="font-semibold mb-2 text-amber-200">{label}:</p>
        <div className="flex gap-4">
          {options.map((opt) => (
            <label key={opt.value} className="flex items-center gap-1 text-amber-200">
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={currentValue === opt.value}
                onChange={handleChange}
                className="w-4 h-4 accent-blue-500"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
    );
  }

  // Default input types (text, email, number)
  return (
    <div className="mb-4">
      <label className="block font-medium text-amber-200 mb-1">{label}:</label>
      <input
        type={type}
        value={currentValue}
        onChange={handleChange}
        placeholder={plsh}
        required={required}
        min={min}
        max={max}
        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default FormValidation;