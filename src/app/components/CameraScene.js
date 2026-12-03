export function CameraScene({ variant }) {
  if (variant === "horno") {
    return (
      <svg
        viewBox="0 0 320 240"
        className="h-full w-full"
        role="img"
        aria-label="Horno de leña encendido"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="320" height="240" fill="#0b1310" />
        <rect x="0" y="150" width="320" height="90" fill="#0f1a15" />
        <g opacity="0.35" stroke="#1c2a22" strokeWidth="2">
          <line x1="0" y1="190" x2="320" y2="190" />
          <line x1="0" y1="215" x2="320" y2="215" />
        </g>
        <path d="M84 150 V92 A76 76 0 0 1 236 92 V150 Z" fill="#17110c" />
        <path d="M100 150 V96 A60 60 0 0 1 220 96 V150 Z" fill="#22140d" />
        <path d="M110 150 V100 A50 50 0 0 1 210 100 V150 Z" fill="#3a1a10" />
        <path
          d="M142 150 C132 132 150 122 152 108 C166 120 172 128 168 150 Z"
          fill="#e7a23b"
        />
        <path
          d="M164 150 C158 138 172 128 176 118 C188 130 190 138 186 150 Z"
          fill="#c07a22"
        />
        <ellipse cx="160" cy="150" rx="54" ry="9" fill="#0b0d0a" opacity="0.7" />
        <rect x="60" y="150" width="200" height="8" fill="#2a1d14" />
        <g fill="#1a120d">
          <rect x="232" y="128" width="46" height="8" rx="3" />
          <rect x="274" y="108" width="8" height="54" rx="3" />
        </g>
        <circle cx="252" cy="132" r="11" fill="#e7a23b" opacity="0.8" />
        <circle cx="248" cy="129" r="2" fill="#93312b" />
        <circle cx="256" cy="133" r="1.8" fill="#93312b" />
        <g fill="#e7a23b" opacity="0.4">
          <circle cx="40" cy="44" r="1.3" />
          <circle cx="280" cy="36" r="1" />
          <circle cx="252" cy="66" r="1.1" />
        </g>
      </svg>
    );
  }

  if (variant === "arcade") {
    return (
      <svg
        viewBox="0 0 320 240"
        className="h-full w-full"
        role="img"
        aria-label="Máquina arcade encendida en la esquina del local"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="320" height="240" fill="#0b1310" />
        <rect x="0" y="176" width="320" height="64" fill="#0f1a15" />
        <line x1="0" y1="176" x2="320" y2="176" stroke="#22352b" strokeWidth="2" />
        <g>
          <path d="M96 176 V74 L224 62 V176 Z" fill="#171419" />
          <path d="M96 74 L224 62 L232 80 L104 92 Z" fill="#241d2a" />
          <rect x="112" y="94" width="96" height="62" fill="#0d1512" />
          <rect
            x="112"
            y="94"
            width="96"
            height="62"
            fill="none"
            stroke="#e7a23b"
            strokeWidth="2"
            opacity="0.7"
          />
          <rect x="124" y="106" width="26" height="4" fill="#e7a23b" opacity="0.8" />
          <rect x="124" y="116" width="40" height="3" fill="#8aa08a" opacity="0.6" />
          <rect x="124" y="124" width="18" height="3" fill="#93312b" opacity="0.8" />
          <rect x="124" y="132" width="34" height="3" fill="#8aa08a" opacity="0.35" />
          <rect x="112" y="158" width="96" height="8" fill="#2a2331" />
          <circle cx="132" cy="156" r="6" fill="#93312b" />
          <rect x="152" y="150" width="4" height="12" rx="2" fill="#c7b590" />
          <circle cx="154" cy="149" r="4" fill="#e7a23b" />
          <circle cx="182" cy="156" r="5" fill="#8aa08a" />
          <circle cx="196" cy="156" r="5" fill="#e7a23b" opacity="0.7" />
        </g>
        <ellipse cx="160" cy="182" rx="78" ry="9" fill="#0a0f0c" opacity="0.8" />
        <g fill="#e7a23b" opacity="0.35">
          <circle cx="42" cy="52" r="1.2" />
          <circle cx="284" cy="44" r="1" />
          <circle cx="300" cy="120" r="1.4" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 240"
      className="h-full w-full"
      role="img"
      aria-label="Escenario con cortinas y la silueta del animatrónico de la casa"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="320" height="240" fill="#0b1310" />
      <rect x="0" y="168" width="320" height="72" fill="#0f1a15" />
      <line x1="0" y1="168" x2="320" y2="168" stroke="#22352b" strokeWidth="2" />
      <rect x="76" y="58" width="168" height="110" fill="#120e0a" />
      <path d="M76 58 H118 C104 94 104 136 118 168 H76 Z" fill="#571d1a" />
      <path d="M244 58 H202 C216 94 216 136 202 168 H244 Z" fill="#571d1a" />
      <path d="M76 58 H244 V66 H76 Z" fill="#3f1513" />
      <rect x="120" y="64" width="80" height="12" fill="#e7a23b" opacity="0.85" />
      <g fill="#070d0a">
        <ellipse cx="160" cy="122" rx="24" ry="26" />
        <circle cx="144" cy="98" r="9" />
        <circle cx="176" cy="98" r="9" />
        <rect x="142" y="144" width="36" height="24" rx="10" />
      </g>
      <circle cx="152" cy="118" r="2.2" fill="#f2b95e" />
      <circle cx="168" cy="118" r="2.2" fill="#f2b95e" />
      <rect x="152" y="131" width="16" height="6" fill="#93312b" />
      <g fill="#17241d">
        <ellipse cx="48" cy="196" rx="42" ry="11" />
        <ellipse cx="272" cy="196" rx="42" ry="11" />
      </g>
      <g fill="#e7a23b" opacity="0.4">
        <circle cx="40" cy="40" r="1.2" />
        <circle cx="280" cy="34" r="1" />
        <circle cx="260" cy="72" r="1.1" />
      </g>
    </svg>
  );
}
