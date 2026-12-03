import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function InputField({ label, id, name, value, onChange, type = "text", placeholder, icon, extraLabel }) {
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordField = type === "password";
  const inputType = isPasswordField ? (showPassword ? "text" : "password") : type;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-xs font-semibold tracking-[0.8px] text-text-label uppercase">{label}</label>
        {extraLabel}
      </div>

      <div className="flex items-center gap-2.5 bg-bg-input border border-border-input rounded-md px-3 py-2.5">
        <span className="text-text-secondary">{icon}</span>
        <input id={id} name={name} type={inputType} value={value} onChange={onChange} placeholder={placeholder} className="w-full bg-transparent text-base text-text-primary placeholder:text-text-secondary outline-none" />
        {isPasswordField && (<button type="button" onClick={() => setShowPassword(!showPassword)} className="text-text-secondary hover:text-text-primary cursor-pointer">
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
        )}
      </div>
    </div>
  );
}