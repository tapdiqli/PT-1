interface StarRatingProps {
  rating: number;
  size?: number;
  showValue?: boolean;
}

export function StarRating({ rating, size = 16, showValue = true }: StarRatingProps) {
  const percent = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <div className="inline-flex items-center gap-2" aria-label={`Classificação ${rating} de 5`}>
      <div className="relative inline-block" style={{ fontSize: size, lineHeight: 1 }}>
        <span className="text-white/20">★★★★★</span>
        <span
          className="absolute inset-0 overflow-hidden whitespace-nowrap text-gold"
          style={{ width: `${percent}%` }}
        >
          ★★★★★
        </span>
      </div>
      {showValue && <span className="text-sm font-semibold text-white">{rating.toFixed(1)}</span>}
    </div>
  );
}
