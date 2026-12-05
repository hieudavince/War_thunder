/** Decorative tactical-map backdrop: grid, range rings, coastline contours and a single radar sweep. */
export function TacticalMap({ className }: { className?: string }) {
  const verticals = Array.from({ length: 13 }, (_, i) => i * 100);
  const horizontals = Array.from({ length: 9 }, (_, i) => i * 100);
  return (
    <svg viewBox="0 0 1200 800" className={className} role="img" aria-label="Tactical map of the Frostline Strait with range rings">
      <defs>
        <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C3A66B" stopOpacity="0" />
          <stop offset="1" stopColor="#C3A66B" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <g stroke="#2F382F" strokeWidth="1">
        {verticals.map((x) => <line key={`v${x}`} x1={x} y1="0" x2={x} y2="800" />)}
        {horizontals.map((y) => <line key={`h${y}`} x1="0" y1={y} x2="1200" y2={y} />)}
      </g>
      <g fill="none" stroke="#65734D" strokeWidth="1.5" opacity="0.7">
        <path d="M0 520 C120 470 190 560 300 520 S470 430 560 470 S700 590 820 540 S1040 430 1200 480" />
        <path d="M0 560 C120 520 200 600 310 565 S470 480 560 515 S700 630 820 585 S1040 480 1200 530" opacity="0.5" />
        <path d="M640 120 C700 90 780 140 760 210 S660 260 620 220 S600 140 640 120Z" />
        <path d="M660 140 C700 120 750 150 740 200 S680 235 650 210 S640 155 660 140Z" opacity="0.5" />
      </g>
      <g fill="none" stroke="#C3A66B" strokeWidth="1" opacity="0.55">
        <circle cx="700" cy="400" r="120" /><circle cx="700" cy="400" r="240" /><circle cx="700" cy="400" r="360" />
        <path d="M700 30V770M330 400H1070" strokeDasharray="4 8" />
      </g>
      <g className="map-sweep" style={{ transformOrigin: '700px 400px' }}>
        <path d="M700 400 L1060 400 A360 360 0 0 0 1020 270 Z" fill="url(#sweep)" />
      </g>
      <g fill="#A5AA9A" fontSize="13" fontFamily="Barlow, sans-serif">
        <text x="706" y="286">12 km</text><text x="706" y="166">24 km</text><text x="706" y="46">36 km</text>
        <text x="20" y="790">N 62°14′  E 004°38′</text>
      </g>
      <g stroke="#A94438" strokeWidth="2" fill="none">
        <path d="M790 330 l14 14 m0 -14 l-14 14" /><path d="M560 450 l14 14 m0 -14 l-14 14" opacity="0.6" />
      </g>
    </svg>
  );
}
