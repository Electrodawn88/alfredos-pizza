export default function Logo({ className = "size-10" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Alfredo's Pizza"
    >
      <circle cx="24" cy="24" r="23" fill="#16110b" />
      <circle cx="24" cy="24" r="21" fill="#e7a23b" />
      <circle
        cx="24"
        cy="24"
        r="21"
        fill="none"
        stroke="#b9771f"
        strokeWidth="4"
      />
      <circle cx="17" cy="18" r="3.2" fill="#93312b" />
      <circle cx="28" cy="15" r="2.6" fill="#93312b" />
      <circle cx="20" cy="29" r="2.8" fill="#93312b" />
      <circle cx="30" cy="27" r="2.4" fill="#93312b" />
      <path
        d="M24 24 L45 20 A21 21 0 0 0 39 7 Z"
        fill="#0e0b08"
        stroke="#b9771f"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
