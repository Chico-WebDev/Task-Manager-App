import React from 'react';
import clsx from 'clsx';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({
  label,
  error,
  className,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>
      )}
      <textarea
        className={clsx(
          "w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg",
          "bg-white dark:bg-gray-700 text-gray-900 dark:text-white",
          "focus:ring-2 focus:ring-blue-500 focus:border-transparent",
          "placeholder:text-gray-500 dark:placeholder:text-gray-400",
          "transition-colors duration-200 resize-none",
          error && "border-red-500 focus:ring-red-500",
          className
        )}
        rows={3}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
};