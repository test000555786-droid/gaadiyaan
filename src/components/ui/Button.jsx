const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-300 ease-in-out focus:outline-none";
  
  const variants = {
    // Updated bg-g-red and hover:bg-red-900 for a deep red-800 look
    primary: "bg-g-red text-white hover:bg-red-900 hover:shadow-lg hover:shadow-red-900/30 px-6 py-3",
    secondary: "bg-g-navy text-white border border-g-navy hover:bg-slate-900 px-6 py-3",
    // Outline now uses the deep red for the border and text
    outline: "bg-transparent text-g-red border-2 border-g-red hover:bg-red-50 px-6 py-3"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;