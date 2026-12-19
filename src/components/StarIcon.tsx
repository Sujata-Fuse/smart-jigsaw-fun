export function StarIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Confetti */}
      <path d="M 20 30 L 25 35" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
      <path d="M 35 15 L 42 22" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
      <path d="M 60 12 L 65 18" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
      <path d="M 80 25 L 85 30" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
      <path d="M 15 50 L 22 52" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
      <path d="M 85 50 L 78 52" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
      <path d="M 25 70 L 20 75" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
      <path d="M 80 70 L 85 75" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />

      {/* Star shadow/outline for depth */}
      <path
        d="M 50 15 L 61 38 L 86 42 L 68 60 L 72 85 L 50 73 L 28 85 L 32 60 L 14 42 L 39 38 Z"
        fill="#b45309"
        transform="translate(0, 4)"
        stroke="#b45309"
        strokeWidth="6"
        strokeLinejoin="round"
      />

      {/* Star Body */}
      <path
        d="M 50 15 L 61 38 L 86 42 L 68 60 L 72 85 L 50 73 L 28 85 L 32 60 L 14 42 L 39 38 Z"
        fill="#fcd34d"
        stroke="#fcd34d"
        strokeWidth="6"
        strokeLinejoin="round"
      />

      {/* Eyes */}
      <path
        d="M 40 50 Q 43 47 46 50"
        fill="none"
        stroke="#1e1b4b"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 54 50 Q 57 47 60 50"
        fill="none"
        stroke="#1e1b4b"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Cheeks */}
      <ellipse cx="38" cy="56" rx="3" ry="2" fill="#f43f5e" opacity="0.6" />
      <ellipse cx="62" cy="56" rx="3" ry="2" fill="#f43f5e" opacity="0.6" />

      {/* Mouth */}
      <path
        d="M 45 54 Q 50 62 55 54"
        fill="#1e1b4b"
        stroke="#1e1b4b"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M 47 55 Q 50 60 53 55" fill="#f43f5e" />
    </svg>
  );
}
