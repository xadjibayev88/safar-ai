// Tonggi osmon: bosh sahifa, til tanlash, tanishuv va kirish sahnalarining umumiy foni. Harakatsiz.
const STARS = [[62, 30, 1.6], [128, 18, 1.1], [196, 52, 1.4], [262, 22, 1.8], [338, 40, 1.2], [404, 16, 1.5], [468, 48, 1.1], [512, 26, 1.7]] as const;

export function Sky() {
  return (
    <span className="hero-sky" aria-hidden="true">
      <svg className="sky-stars" viewBox="0 0 560 120">{STARS.map(([x, y, r]) => <circle key={x} className="star" cx={x} cy={y} r={r} />)}</svg>
      <svg className="sky-clouds" viewBox="0 0 560 120" preserveAspectRatio="none">
        <path className="far" d="M0 120V70C40 40 90 48 118 66 142 30 210 26 240 60 276 38 330 44 352 72 384 40 450 40 474 70 500 52 540 54 560 66V120Z" />
        <path className="near" d="M0 120V98C36 76 78 80 104 94 136 62 196 64 224 92 262 78 300 82 322 98 356 70 414 70 440 96 470 80 526 82 560 96V120Z" />
      </svg>
    </span>
  );
}
