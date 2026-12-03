
export default function AuthHeader({ icon, badge, title, description}) {
  return (
    <header className="flex flex-col items-center text-center max-w-md mb-6">
      <span className="flex items-center gap-1.5 px-badge-x py-badge-y rounded-pill text-xs font-semibold bg-badge-bg text-text-badge border border-border-badge">{icon}{badge}</span>
      <h1 className="mt-3 font-heading text-heading text-text-primary">{title}</h1>
      <p className="mt-2 p-3 text-base text-text-secondary">{description}</p>
    </header>
  );
}