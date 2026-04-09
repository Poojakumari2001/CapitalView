export const IconLogo = () => (
  <svg
    width={30}
    height={30}
    viewBox="0 0 60 60"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* C shape */}
    <path
      d="M40 15 A20 20 0 1 0 40 45"
      fill="none"
      stroke="var(--logo-primary)"
      strokeWidth={3.5} // reduce stroke thickness for smaller size
    />

    {/* Chart line */}
    <polyline
      points="32,35 38,30 44,32 50,22"
      fill="none"
      stroke="var(--logo-primary)"
      strokeWidth={1.5} // adjust stroke to look balanced
    />
  </svg>
)
