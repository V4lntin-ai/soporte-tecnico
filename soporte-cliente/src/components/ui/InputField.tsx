import React from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';

interface InputFieldProps {
  label: string;
  type?: string;
  error?: string;
  registration: UseFormRegisterReturn;
  isTextArea?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  type = 'text',
  error,
  registration,
  isTextArea = false,
}) => {
  const inputStyles = `w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors ${
    error ? 'border-red-500 focus:ring-red-500 bg-red-50' : 'border-gray-300 focus:ring-blue-500 bg-white'
  }`;

  return (
    <div className="flex flex-col w-full">
      <label className="mb-1 text-sm font-semibold text-gray-700">
        {label}
      </label>
      
      {isTextArea ? (
        <textarea
          {...registration}
          className={inputStyles}
          rows={4}
        />
      ) : (
        <input
          type={type}
          {...registration}
          className={inputStyles}
        />
      )}
      
      {error && <span className="mt-1 text-xs text-red-500 font-medium">{error}</span>}
    </div>
  );
};