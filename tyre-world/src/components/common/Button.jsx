const Button = ({ children, variant = 'primary', size = 'md', className = '', onClick, ...props }) => {
  const baseStyles = 'font-semibold rounded-3xl transition-all duration-300 inline-flex items-center justify-center gap-2';

  const variants = {
    primary: 'bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl font-black',
    secondary: 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50 font-black',
    outline: 'border-2 border-black text-black hover:bg-black hover:text-white bg-white font-black',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
