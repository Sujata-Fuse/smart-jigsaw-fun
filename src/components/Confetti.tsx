export function Confetti({ count = 60 }: { count?: number }) {
  const colors = ["#ec4899", "#22d3ee", "#f59e0b", "#a78bfa", "#34d399", "#f472b6"];
  const pieces = Array.from({ length: count }, (_, i) => {
    const left = Math.random() * 100;
    const delay = Math.random() * 1.5;
    const duration = 2 + Math.random() * 2;
    const color = colors[i % colors.length];
    const rotate = Math.random() * 360;
    return (
      <span
        key={i}
        className="confetti-piece"
        style={{
          left: `${left}%`,
          top: "-20px",
          backgroundColor: color,
          transform: `rotate(${rotate}deg)`,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        }}
      />
    );
  });
  return <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">{pieces}</div>;
}
