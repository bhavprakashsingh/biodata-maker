import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const TextInput: React.FC<InputProps> = ({ label, className, ...props }) => (
  <div className="mb-3">
    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">
      {label}
    </label>
    <input
      className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent text-sm transition-shadow ${className}`}
      type="text"
      {...props}
    />
  </div>
);

export const SelectInput: React.FC<{
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
}> = ({ label, value, onChange, options }) => (
  <div className="mb-3">
    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">
      {label}
    </label>
    <select
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-500 text-sm bg-white"
      value={value}
      onChange={onChange}
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, className, ...props }) => (
  <div className="mb-3">
    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">
      {label}
    </label>
    <textarea
      className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent text-sm transition-shadow ${className}`}
      {...props}
    />
  </div>
);