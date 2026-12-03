export default function TermsCheckbox({ id, name, label, checked, onChange }) {
  return (
    <div className="flex items-start gap-2.5 mt-1">
      <input id={id || name} name={name} type="checkbox" checked={checked} onChange={onChange} className="mt-1 h-4 w-4 accent-accent-primary cursor-pointer rounded" />
      <label htmlFor={id || name} className="text-sm text-text-secondary leading-relaxed cursor-pointer">{label}</label>
    </div>
  );
}