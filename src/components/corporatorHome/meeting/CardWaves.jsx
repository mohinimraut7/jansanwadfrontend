// Card च्या खालच्या दोन्ही कोपऱ्यांतील aqua लाटा (latest_meeting_card_empty.png प्रमाणे)
export default function CardWaves() {
  return (
    <svg viewBox="0 0 800 90" preserveAspectRatio="none" aria-hidden="true"
      className="absolute inset-x-0 bottom-0 -z-10 h-24 w-full">
      <defs>
        <linearGradient id="chWave" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8DE9EA" />
          <stop offset="1" stopColor="#D9F8F9" />
        </linearGradient>
      </defs>
      <path d="M0 10C90 62 200 84 330 90H0Z" fill="url(#chWave)" opacity=".55" />
      <path d="M0 34C80 72 170 86 270 90H0Z" fill="url(#chWave)" />
      <path d="M800 4C720 60 620 84 480 90H800Z" fill="url(#chWave)" opacity=".55" />
      <path d="M800 30C730 70 650 86 540 90H800Z" fill="url(#chWave)" />
    </svg>
  );
}
