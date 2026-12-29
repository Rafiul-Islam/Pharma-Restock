import React from 'react';

interface ButtonProps {
  isLoading: boolean;
  loadingText: string;
  text: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const ButtonWithLoader: React.FC<ButtonProps> = ({ 
  isLoading, 
  loadingText,
  text,
  type = 'submit',
  className = '',
  onClick,
  disabled = false
}) => {
  return (
    <button 
      type={type} 
      disabled={isLoading || disabled} 
      onClick={onClick}
      className={`${className}`}
    >
      {isLoading ? (
        <div className="flex items-center justify-center gap-2">
          <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          {loadingText}
        </div>
      ) : (
        text
      )}
    </button>
  );
};

export default ButtonWithLoader;