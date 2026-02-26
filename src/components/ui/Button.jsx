const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle =
    "inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-300 ease-in-out focus:outline-none";

  const variants = {
    primary:
      "bg-red-700 text-white hover:bg-red-800 hover:shadow-lg hover:shadow-red-900/30 px-6 py-3",

    secondary:
      "bg-slate-900 text-white border border-slate-900 hover:bg-black px-6 py-3",

    outline:
      "bg-transparent text-red-700 border-2 border-red-700 hover:bg-red-50 px-6 py-3",
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;