export default function SubmitButton({ label, type, icon, rightIcon, loading }) {
  return (
    <div>
      <button type={type} disabled={loading} className="flex items-center justify-center gap-2 mt-2 w-full bg-text-primary text-text-button font-semibold text-base py-3 px-4 rounded-md cursor-pointer ">
        {loading ? <span className="loading loading-spinner loading-md"></span> : <>{icon && <span className="inline-flex items-center">{icon}</span>}<span>{label}</span>{rightIcon && <span className="inline-flex items-center">{rightIcon}</span>}</>}
      </button>
    </div>
  );
}