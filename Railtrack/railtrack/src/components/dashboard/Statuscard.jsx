import React from "react";
import Card from "../Card";

const Statuscard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  borderColor,
  iconColor,
  textColor,
}) => {
  return (
    <Card
      className="border-t-4 px-5 py-5 transition hover:shadow-md"
      style={{ borderTopColor: borderColor }}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-slate-400">
            {title}
          </p>

          <h2
            className="text-3xl font-bold tracking-tight"
            style={{ color: textColor || "#0f172a" }}
          >
            {value}
          </h2>

          <p className="text-xs text-slate-400">{subtitle}</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3">
          {Icon && <Icon size={18} className={iconColor} />}
        </div>
      </div>
    </Card>
  );
};

export default Statuscard;