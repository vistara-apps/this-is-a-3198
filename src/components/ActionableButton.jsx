import React from 'react';

const ActionableButton = ({ 
  children, 
  variant = 'default', 
  onClick, 
  disabled = false, 
  className = '' 
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'schedule':
        return 'bg-blue-600 hover:bg-blue-700 text-white';
      case 'confirm':
        return 'bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white';
      default:
        return 'glass-effect hover:bg-white hover:bg-opacity-10 text-white';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-3 rounded-lg transition-all duration-200 font-medium ${getVariantStyles()} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      {children}
    </button>
  );
};

export default ActionableButton;