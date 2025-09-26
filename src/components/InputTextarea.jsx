import React from 'react'
import clsx from 'clsx'

function InputTextarea({ 
  label, 
  placeholder, 
  value, 
  onChange, 
  resizable = false, 
  rows = 4,
  error,
  ...props 
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <textarea
        className={clsx(
          'w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm',
          'focus:ring-2 focus:ring-primary focus:border-primary',
          'placeholder-gray-400 text-text-primary bg-surface',
          'transition-colors duration-200',
          {
            'resize-none': !resizable,
            'resize-y': resizable,
            'border-red-500 focus:ring-red-500 focus:border-red-500': error,
          }
        )}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

export default InputTextarea