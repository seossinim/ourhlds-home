/** A cross-section of the same orbital form at different angles. */
export default function Contour({ angle = 0 }: { angle?: number }) {
  return (
    <svg className="contour" viewBox="0 0 680 540" fill="none" aria-hidden="true" focusable="false">
      <g transform={`rotate(${angle} 340 270)`}>
        {Array.from({ length: 36 }, (_, i) => (
          <ellipse
            key={i}
            cx={330 + i * 1.5}
            cy={273 - i * 0.3}
            rx={283 - i * 1.1}
            ry={85 + i * 2.15}
            transform={`rotate(${i * 2.15 - 56} 340 270)`}
            stroke="currentColor"
            strokeWidth=".85"
          />
        ))}
        <path d="M328 270h24m-12-12v24" stroke="currentColor" strokeWidth="2" />
        <circle cx="479" cy="50" r="5" fill="currentColor" />
        <circle cx="167" cy="345" r="3" fill="currentColor" />
      </g>
    </svg>
  );
}
