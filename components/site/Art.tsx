// Original illustrations. They are decorative and are not screenshots of the product.
export function Panel({ n = 0 }: { n?: number }) {
  return (
    <svg viewBox="0 0 400 250" className="w-full rounded-lg border border-white/20" aria-hidden>
      <defs><linearGradient id={`g${n}`} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#174049" /><stop offset="1" stopColor="#5858a3" /></linearGradient></defs>
      <rect width="400" height="250" fill={`url(#g${n})`} />
      <rect x="55" y="30" width="345" height="220" rx="10" fill="#fff" />
      <rect x="55" y="30" width="70" height="220" fill="#1e3a42" />
      <path d="M80 60h12v-10h8v10h12v8h-12v12h-8V68H80z" fill="#ccef08" />
      {n % 3 === 1 && (
        <g transform="translate(150 50)">
          <rect width="160" height="10" rx="5" fill="#174049" />
          {[30, 48, 66, 84, 114, 132, 150].map((y, i) => <rect key={y} y={y} width={[220, 205, 225, 130, 215, 225, 170][i]} height="7" rx="3" fill="#a2b3b6" />)}
          <rect x="-8" y="108" width="238" height="56" rx="6" fill="#ccef08" opacity=".22" />
        </g>
      )}
      {n % 3 === 2 && (
        <g transform="translate(150 55)">
          {[120, 76, 148, 54, 98].map((v, i) => <rect key={i} x={i * 44} y={150 - v} width="26" height={v} rx="4" fill={i === 2 ? "#ccef08" : "#174049"} />)}
          <path d="M-5 150h230" stroke="#a2b3b6" strokeWidth="2" />
        </g>
      )}
      {n % 3 === 0 && [0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(150 ${55 + i * 48})`}>
          <circle cx="6" cy="8" r="6" fill={i === n % 4 ? "#ccef08" : "#06a57f"} />
          <path d="M6 14v34" stroke="#d9dedf" strokeWidth="2" />
          <rect x="24" y="2" width={[180, 130, 200, 155][(i + n) % 4]} height="8" rx="4" fill="#174049" opacity=".75" />
          <rect x="24" y="18" width={[210, 225, 160, 195][(i + n) % 4]} height="6" rx="3" fill="#a2b3b6" />
          <rect x="24" y="29" width="60" height="9" rx="4" fill="#edfbc1" />
        </g>
      ))}
    </svg>
  );
}

export function HeroScene() {
  return (
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="room" x2="0" y2="1"><stop stopColor="#3a3b38" /><stop offset="1" stopColor="#140d0a" /></linearGradient>
        <linearGradient id="fade" x2="1" y2="0"><stop stopColor="#08262b" stopOpacity=".85" /><stop offset=".65" stopColor="#08262b" stopOpacity=".1" /></linearGradient>
      </defs>
      <rect width="1440" height="760" fill="url(#room)" />
      {[860, 1010, 1160].map((x) => <rect key={x} x={x} y="80" width="120" height="340" fill="#8fa3a0" opacity=".16" />)}
      <g fill="#1d1a18">
        <circle cx="820" cy="300" r="48" /><path d="M735 500c0-110 40-145 85-145s90 40 90 145z" />
        <circle cx="1185" cy="265" r="52" /><path d="M1085 500c0-125 45-165 100-165s105 45 105 165z" />
        <circle cx="560" cy="350" r="42" /><path d="M485 520c0-95 35-125 75-125s80 35 80 125z" />
      </g>
      <path d="M300 520h1140v240H180z" fill="#3b2317" />
      <path d="M300 520h1140v10H296z" fill="#6b432b" />
      <g fill="#e8e4da" opacity=".75"><path d="M850 545l110-6 16 48-118 8z" /><path d="M1090 560l90 4-6 44-96-5z" /></g>
      <rect width="1440" height="760" fill="url(#fade)" />
    </svg>
  );
}

const ICONS = [
  "M10 4a6 6 0 104 10l5 5M10 4a6 6 0 016 6 6 6 0 01-6 6 6 6 0 01-6-6 6 6 0 016-6z", "M13 2L4 14h7l-1 8 9-12h-7z",
  "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6", "M7 3h9l4 4v11H7zM4 7v14h12M10 10h7M10 14h7", "M4 20V10M10 20V4M16 20v-7M22 20H2", "M4 5h16v11H9l-5 4z",
];
export const Icon = ({ i }: { i: number }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d={ICONS[i % ICONS.length]} /></svg>
);
