import React from 'react';

const Button = ({ children, type = 'button', variant = 'primary', className = '', ...props }) => {
  const baseStyles = "w-full py-3 px-4 rounded-xl font-medium transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30 focus:ring-blue-500",
    secondary: "bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 focus:ring-white/50",
  };

  return (
    <button 
      type={type} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
