

const Button = ({
  children,
  variant = "primary",
  icon: Icon,
  onClick,
  className = "",
}) => {
  const baseStyle =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer";

  const variants = {
    primary:
      "bg-[#902D41] text-white hover:bg-[#7A2436]",

    cherry:
      "text-white bg-[#902D41] hover:bg-[#902D41]/15",

    outline:
      "border border-[#902D41]/20 text-[#902D41] hover:bg-[#902D41]/5",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={18} />}

      {children}
    </button>
  );
};

export default Button;