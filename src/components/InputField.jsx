import React from "react";

export default function InputField({ label, type="text", name, value, onChange, placeholder, required=false }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-medium">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="border rounded-lg px-3 py-2 focus:outline-blue-600"
      />
    </div>
  );
}
