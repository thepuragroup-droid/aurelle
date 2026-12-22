/** Text set around a circle, for badges and discs. */
export function RimText({
  text,
  size = 120,
  className = "",
  fontSize = 9.5,
  spin = true,
}: {
  text: string;
  size?: number;
  className?: string;
  fontSize?: number;
  spin?: boolean;
}) {
  const r = 50 - fontSize;
  const id = `rim-${text.length}-${size}-${Math.round(fontSize * 10)}`;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`${spin ? "spin-slow" : ""} ${className}`}
      aria-hidden
    >
      <defs>
        <path id={id} d={`M50,50 m-${r},0 a${r},${r} 0 1,1 ${r * 2},0 a${r},${r} 0 1,1 -${r * 2},0`} />
      </defs>
      <text fontSize={fontSize} letterSpacing="2.4" fill="currentColor">
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
    </svg>
  );
}
