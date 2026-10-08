/** A five-point star, like the gold stars on the Family Life Center. */
export default function Star({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title && <title>{title}</title>}
      <path
        fill="currentColor"
        d="M12 1.6l3.09 6.9 7.51.77-5.62 5.04 1.58 7.39L12 17.9l-6.56 3.8 1.58-7.39L1.4 9.27l7.51-.77L12 1.6z"
      />
    </svg>
  );
}
