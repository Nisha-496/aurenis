// A C that parts down the middle, the way the product photos do.
export default function Mark({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4.5">
      <path d="M14.5 4.5a11.5 11.5 0 0 0 0 23M18.5 4.5a11.5 11.5 0 0 1 8.1 3.4M18.5 27.5a11.5 11.5 0 0 0 8.1-3.4" />
    </svg>
  )
}
