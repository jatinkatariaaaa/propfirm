interface IconMarkProps {
  className?: string;
  size?: number;
  inverted?: boolean;
}

export function IconMark({ className, size = 28, inverted = false }: IconMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="8"
        fill={inverted ? "#fff" : "var(--ink-950)"}
      />
      <path
        d="M9 9.5h14M16 9.5v13M11.5 16h6.5a3.5 3.5 0 0 0 0-7H11.5"
        stroke={inverted ? "var(--ink-950)" : "#E6D9A0"}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
