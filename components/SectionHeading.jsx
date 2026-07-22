export default function SectionHeading({ eyebrow, title, className = "" }) {
  return (
    <div className={`mx-auto max-w-2xl text-center ${className}`}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
    </div>
  );
}
