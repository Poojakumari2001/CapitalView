export const Logo = () => (
  <svg
    width={180}
    height={60}
    viewBox="0 0 180 60"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Background */}
    <rect className="bg" width={180} height={60} rx={10} />

    {/* C shape */}
    <path
      d="M40 15 A20 20 0 1 0 40 45"
      fill="none"
      stroke="var(--logo-primary)"
      strokeWidth={4}
    />

    {/* Chart line */}
    <polyline
      points="32,35 38,30 44,32 50,22"
      fill="none"
      stroke="var(--logo-primary)"
      strokeWidth={2}
    />

    {/* Text */}
    <text x={70} y={36} className="text" fontSize={18} fontFamily="sans-serif">
      CapitalView
    </text>
  </svg>
)
