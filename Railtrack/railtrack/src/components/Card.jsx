import React from "react";

const Card = ({ children, className = "", style }) => {
  return (
    <div
      style={style}
      className={`rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;