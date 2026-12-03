import { MapPin } from "lucide-react";

const StationInput = ({
  label,
  value,
  placeholder,
  onChange,
}) => {
  return (
    <div className="w-full">
      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
        {label}
      </label>

      <div className="relative">
        <MapPin
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-sm font-medium text-slate-900 outline-none transition focus:border-[#902D41] focus:bg-white focus:ring-2 focus:ring-[#902D41]/10"
        />
      </div>
    </div>
  );
};

export default StationInput;