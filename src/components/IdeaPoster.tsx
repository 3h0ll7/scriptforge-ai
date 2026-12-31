import type { ReactNode } from "react";

/** One bold cut-paper picture per starter idea, drawn in its platform's frame shape. */

const pie = (cx: number, cy: number, r: number, from: number, to: number) => {
  const at = (t: number) => `${(cx + r * Math.sin(t * 2 * Math.PI)).toFixed(1)} ${(cy - r * Math.cos(t * 2 * Math.PI)).toFixed(1)}`;
  return `M${cx} ${cy}L${at(from)}A${r} ${r} 0 ${to - from > 0.5 ? 1 : 0} 1 ${at(to)}Z`;
};

const wide: Record<string, ReactNode> = {
  "morning-habits": (
    <>
      <g stroke="#f53d53" strokeWidth="15" strokeLinecap="round">
        {[-36, 0, 36, 72].map((a) => <path key={a} d="M232 38V10" transform={`rotate(${a} 232 142)`} />)}
      </g>
      <circle cx="232" cy="142" r="74" fill="#ffe047" />
      <path d="M232 68a74 74 0 0 1 0 148 94 94 0 0 0 0-148z" fill="#ffb029" />
    </>
  ),
  budget: (
    <>
      <circle cx="256" cy="126" r="66" fill="#000" opacity="0.18" />
      <path d={pie(250, 118, 66, 0, 0.5)} fill="#25115c" />
      <path d={pie(250, 118, 66, 0.5, 0.8)} fill="#ffe047" />
      <path d={pie(250, 118, 66, 0.8, 1)} fill="#ffffff" />
    </>
  ),
  startup: (
    <>
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={104 + i * 30} y={132 - i * 13} width="31" height="180" fill={i === 6 ? "#f53d53" : i % 2 ? "#4a1f86" : "#25115c"} />
      ))}
      <path d="M297 54V8" stroke="#000" strokeWidth="5" />
      <path d="M299 8h26l-8 10 8 10h-26z" fill="#ffe047" />
    </>
  ),
  study: (
    <>
      <g transform="rotate(-10 200 80)">
        <rect x="172" y="34" width="78" height="104" fill="#0f7a5f" />
        <rect x="178" y="26" width="78" height="104" fill="#ffffff" />
        <path d="M203 64c0-22 32-20 30 0-1 12-15 11-15 25" fill="none" stroke="#000" strokeWidth="8" strokeLinecap="round" />
        <circle cx="218" cy="106" r="5.5" fill="#000" />
      </g>
      <g transform="rotate(9 280 90)">
        <rect x="238" y="44" width="78" height="104" fill="#0f7a5f" />
        <rect x="244" y="36" width="78" height="104" fill="#ffe047" />
        <path className="poster-keep" d="m264 88 13 15 26-34" fill="none" stroke="#000" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ),
  launch: (
    <>
      <circle cx="244" cy="84" r="82" fill="#ffe047" />
      <g transform="translate(246 74) rotate(38)">
        <path d="M-17 46c-8 34 6 44 17 66 11-22 25-32 17-66z" fill="#f53d53" />
        <path d="M-8 46c-3 17 3 24 8 35 5-11 11-18 8-35z" fill="#ffffff" />
        <path d="M-24 14c-22 12-24 28-24 44l28-12zM24 14c22 12 24 28 24 44L20 46z" fill="#f53d53" />
        <path d="M0-80c34 34 32 88 20 128h-40C-32 8-34-46 0-80z" fill="#ffffff" />
        <path d="M0-80c34 34 32 88 20 128H4C16 0 18-44 0-80z" fill="#b9c9de" />
        <circle cy="-16" r="12" fill="#25115c" />
      </g>
    </>
  ),
  reading: (
    <>
      <g stroke="#ffe047" strokeWidth="12" strokeLinecap="round">
        {[-52, -26, 0, 26, 52].map((a) => <path key={a} d="M226 32V4" transform={`rotate(${a} 226 126)`} />)}
      </g>
      <path d="M126 70c36-16 76-14 100 8 24-22 64-24 100-8v78c-36-14-76-12-100 8-24-20-64-22-100-8z" fill="#25115c" />
      <path d="M134 60c34-14 70-12 92 8v78c-22-18-58-20-92-8z" fill="#ffffff" />
      <path d="M318 60c-34-14-70-12-92 8v78c22-18 58-20 92-8z" fill="#dfe8f3" />
      <path d="M150 78c20-5 40-4 58 5M150 96c20-5 40-4 58 5M244 83c18-9 38-10 58-5M244 101c18-9 38-10 58-5" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  "exam-course": (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(190 ${22 + i * 31})`}>
          <circle r="11" fill={i === 2 ? "#f53d53" : "#ffffff"} stroke="#000" strokeWidth="4" />
          <rect x="24" y="-6" width={[92, 74, 104, 60][i]} height="12" rx="6" fill={i === 2 ? "#000" : "#0f7a5f"} />
        </g>
      ))}
    </>
  ),
};

const tall: Record<string, ReactNode> = {
  own: <rect className="poster-caret" x="58" y="126" width="64" height="118" fill="#ffffff" />,
  "ai-tools": (
    <>
      <circle cx="100" cy="192" r="76" fill="#000" opacity="0.18" />
      <circle cx="92" cy="182" r="76" fill="#ffffff" />
      <path d={pie(92, 182, 76, 0, 10 / 12)} fill="#80c8ff" />
      <circle cx="92" cy="182" r="76" fill="none" stroke="#000" strokeWidth="8" />
      <path d="M92 134v48l-34-20" fill="none" stroke="#000" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  "nurse-shift": (
    <>
      <circle cx="104" cy="214" r="112" fill="#25115c" />
      <path d="M112 128a62 62 0 1 0 46 96 52 52 0 0 1-46-96z" fill="#ffe047" />
      <g fill="#ffffff"><circle cx="150" cy="160" r="5" /><circle cx="124" cy="176" r="3.5" /><circle cx="164" cy="196" r="3.5" /></g>
    </>
  ),
  "home-workout": (
    <>
      <circle cx="90" cy="176" r="84" fill="#80c8ff" />
      <ellipse cx="92" cy="258" rx="60" ry="9" fill="#000" opacity="0.2" />
      <g fill="none" stroke="#f53d53" strokeWidth="21" strokeLinecap="round" strokeLinejoin="round">
        <path d="M34 118 66 150 90 158 114 150 146 118" />
        <path d="M90 158V194L52 246M90 194 128 246" />
      </g>
      <circle cx="90" cy="121" r="18" fill="#25115c" />
    </>
  ),
  travel: (
    <>
      <circle cx="128" cy="160" r="38" fill="#ffe047" />
      <path d="M-10 250 52 156 92 212 122 178 200 262V330H-10z" fill="#0f7a5f" />
      <path d="M52 156 92 212 78 250 60 226 40 240z" fill="#83e39a" />
      <path d="M-10 236c40-16 80 12 200-6v100H-10z" fill="#80c8ff" />
      <path d="M56 132c0-48 66-48 66 0 0 24-22 38-33 64-11-26-33-40-33-64z" fill="#f53d53" />
      <circle cx="89" cy="131" r="12" fill="#ffffff" />
    </>
  ),
  photo: (
    <>
      <circle cx="98" cy="194" r="84" fill="#000" opacity="0.2" />
      <circle cx="90" cy="184" r="84" fill="#25115c" />
      <circle cx="90" cy="184" r="64" fill="#ffffff" />
      <circle cx="90" cy="184" r="54" fill="#000000" />
      <circle cx="90" cy="184" r="34" fill="#4a1f86" />
      <circle cx="90" cy="184" r="17" fill="#f53d53" />
      <circle cx="72" cy="164" r="11" fill="#ffffff" />
    </>
  ),
};

export default function IdeaPoster({ id }: { id: string }) {
  return id in tall ? (
    <svg viewBox="0 0 180 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(0 10)">{tall[id]}</g></svg>
  ) : (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g className="poster-wide">{wide[id]}</g></svg>
  );
}
