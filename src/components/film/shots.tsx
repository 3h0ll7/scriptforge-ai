import type { CSSProperties, ReactNode } from "react";

/* Cut-paper illustrations for the example Reel. Light comes from the upper left. */

const step = (i: number, extra: CSSProperties = {}) => ({ "--i": i, ...extra }) as CSSProperties;

/** One piece of cut paper with its hard shadow. */
function Cut({ d, fill, dx = 5, dy = 8 }: { d: string; fill: string; dx?: number; dy?: number }) {
  return (
    <>
      <path d={d} fill="#000" opacity="0.2" transform={`translate(${dx} ${dy})`} />
      <path d={d} fill={fill} />
    </>
  );
}

const Frame = ({ bg, children }: { bg: string; children: ReactNode }) => (
  <svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="360" height="640" fill={bg} />
    {children}
  </svg>
);

const GLASS = "M-46 0C-46 40-30 62-28 88-26 112-44 128-42 156-40 184-24 190-20 198H20C24 190 40 184 42 156 44 128 26 112 28 88 30 62 46 40 46 0Z";

/** The istikan: a waisted Iraqi tea glass on its saucer. */
function Istikan({ x, y, s = 1, tea = 0.84, id, filling = false }: { x: number; y: number; s?: number; tea?: number; id: string; filling?: boolean }) {
  const top = 198 - 190 * tea;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="6" cy="212" rx="92" ry="19" fill="#000" opacity="0.2" />
      <ellipse cx="0" cy="204" rx="90" ry="18" fill="#fff" />
      <ellipse cx="0" cy="203" rx="76" ry="13.5" fill="none" stroke="#d50b27" strokeWidth="4" strokeDasharray="9 6" />
      <ellipse cx="0" cy="202" rx="50" ry="8" fill="#c9d8ea" />
      <clipPath id={id}><path d={GLASS} /></clipPath>
      <path d={GLASS} fill="#fff" opacity="0.34" />
      <g clipPath={`url(#${id})`}>
        {tea > 0 && (
          <g className={filling ? "shot-fill" : undefined}>
            <rect x="-60" y={top} width="120" height="220" fill="#a83208" />
            <rect x="-60" y={top} width="46" height="220" fill="#d9540f" />
            <ellipse cx="0" cy={top} rx="50" ry="7" fill="#ff8a2b" />
          </g>
        )}
        <path d="M-37 6C-36 44-20 64-19 90-18 114-34 130-32 158" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.72" />
        <path d="M46 0C46 40 30 62 28 88 26 112 44 128 42 156 40 184 24 190 20 198H8C18 182 30 176 30 152 30 128 16 112 18 88 20 60 34 40 34 0Z" fill="#000" opacity="0.13" />
      </g>
      <ellipse cx="0" cy="1" rx="45" ry="6.5" fill="none" stroke="#ffc53d" strokeWidth="5" />
    </g>
  );
}

const Steam = ({ x, y, s = 1, color = "#fff" }: { x: number; y: number; s?: number; color?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth="11" strokeLinecap="round">
    {[-26, 0, 26].map((dx, i) => (
      <g key={dx} className="shot-steam" style={step(i)}>
        <path d={`M${dx} 0c-16-18 16-32 0-52s14-30 2-48`} />
      </g>
    ))}
  </g>
);

function Cover({ title }: { title: string }) {
  return (
    <Frame bg="#ffb029">
      <circle cx="180" cy="420" r="196" fill="#ffe047" />
      <Steam x={180} y={296} s={0.9} />
      <Istikan x={180} y={318} s={1.28} id="g-cover" />
      <foreignObject x="26" y="52" width="308" height="190">
        <p style={{ font: "700 39px/1.04 var(--font-ui)", letterSpacing: "var(--cover-track)", color: "#000", margin: 0 }}>{title}</p>
      </foreignObject>
    </Frame>
  );
}

function EmptyGlass() {
  return (
    <Frame bg="#f53d53">
      <path d="M-20 0H190L330 480H60Z" fill="#ff9675" opacity="0.75" />
      <path d="M40 0H140L268 480H128Z" fill="#ffe047" opacity="0.7" />
      <rect y="476" width="360" height="164" fill="#7c0f22" />
      <ellipse cx="190" cy="522" rx="170" ry="34" fill="#f53d53" />
      <g className="shot-push">
        <g className="shot-turn"><Istikan x={180} y={152} s={1.76} tea={0} id="g-empty" /></g>
      </g>
    </Frame>
  );
}

function Kitchen() {
  return (
    <Frame bg="#3a2c9c">
      <g className="shot-push">
        <rect x="46" y="38" width="268" height="232" fill="#1f165f" />
        <rect x="56" y="48" width="248" height="212" fill="#ff9675" />
        <rect x="56" y="48" width="248" height="86" fill="#ffa3cb" />
        <circle cx="230" cy="178" r="46" fill="#ffe047" />
        <path d="M56 260V208H92V190H128V214H166V178H196V214H236V200H270V222H304V260Z" fill="#4b1f6e" />
        {[[104, 98, 1], [276, 122, 0.8]].map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#1f165f">
            <path d="M-4 4C2 50 2 90-4 164H8C10 90 10 50 4 4Z" />
            <path d="M0 6C-18-14-42-12-54 8-34 2-16 4 0 10 16 4 34 2 54 8 42-12 18-14 0 6Z" />
            <path d="M0 6C-10-22-32-34-50-28-30-22-14-8-2 10 12-8 28-22 48-28 32-34 10-22 0 6Z" />
            <path d="M0 6C-22 8-36 26-38 44-26 28-14 18 0 12 14 18 26 28 38 44 36 26 22 8 0 6Z" />
          </g>
        ))}
        <path d="M176 48h8v212h-8zM56 150h248v8H56z" fill="#1f165f" />
        <path d="M34 262H326V280H34Z" fill="#83e39a" />

        <rect y="536" width="360" height="104" fill="#0b0730" />
        <rect y="528" width="360" height="12" fill="#80c8ff" />
        {[122, 150, 180, 210, 238].map((x, i) => (
          <g key={x} className="shot-flame" style={step(i)}>
            <path d={`M${x} 494c16 16 17 38 0 38s-16-22 0-38z`} fill="#ff9675" />
            <path d={`M${x} 510c8 9 9 21 0 21s-8-12 0-21z`} fill="#ffe047" />
          </g>
        ))}

        <Steam x={300} y={352} s={0.8} color="#ffa3cb" />
        {/* The water kettle, with the teapot keeping warm on top of it. */}
        <Cut d="M88 494C76 420 112 376 180 376S284 420 272 494Z" fill="#c6d6ec" />
        <path d="M206 379C262 390 283 428 272 494H214C234 452 232 408 206 379Z" fill="#8fa6cb" />
        <Cut d="M262 452C302 448 296 400 318 386L332 398C318 412 324 468 266 478Z" fill="#c6d6ec" />
        <path d="M104 450C100 424 114 404 134 396" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
        <Cut d="M124 334C124 304 150 296 180 296S236 304 236 334 214 376 180 376 124 364 124 334Z" fill="#f53d53" />
        <path d="M200 298C226 302 236 314 236 334 236 360 220 372 198 375 214 352 216 320 200 298Z" fill="#b3142c" />
        <Cut d="M128 352C96 350 100 318 80 310L90 298C114 306 114 330 132 330Z" fill="#f53d53" />
        <path d="M232 314C268 304 270 356 230 354" fill="none" stroke="#f53d53" strokeWidth="11" />
        <Cut d="M142 300C146 278 214 278 218 300Z" fill="#ffe047" dy={4} />
        <circle cx="180" cy="276" r="9" fill="#ffe047" />
      </g>
    </Frame>
  );
}

const LEAVES = [
  [128, 300, 20], [168, 268, 80], [206, 330, 140], [150, 372, 210], [226, 274, 300], [184, 408, 40], [238, 384, 120],
  [118, 350, 260], [198, 296, 10], [164, 330, 190], [214, 420, 330], [142, 414, 90],
];

function TopShot() {
  return (
    <Frame bg="#0f7a5f">
      {Array.from({ length: 28 }, (_, i) => (
        <rect key={i} x={(i % 4) * 92 - 4} y={Math.floor(i / 4) * 92 + 2} width="86" height="86" fill={(i * 7) % 5 < 2 ? "#129171" : "#0c6b53"} />
      ))}
      <g className="shot-push">
        <path d="M4 306H46V390H4C-10 378-10 318 4 306ZM356 306H314V390H356C370 378 370 318 356 306Z" fill="#06382c" />
        <circle cx="187" cy="360" r="152" fill="#000" opacity="0.26" />
        <circle cx="180" cy="348" r="152" fill="#dfe8f3" />
        <path d="M180 196A152 152 0 0 1 180 500 136 152 0 0 0 180 196Z" fill="#a5b6d0" />
        <circle cx="180" cy="348" r="132" fill="#7a2206" />
        <circle cx="176" cy="342" r="118" fill="#a83208" />
        <path d="M92 300A100 100 0 0 1 190 248 118 118 0 0 0 92 300Z" fill="#ff8a2b" />
        <circle cx="196" cy="366" r="58" fill="none" stroke="#d9540f" strokeWidth="6" />
        <circle cx="196" cy="366" r="30" fill="none" stroke="#d9540f" strokeWidth="5" />
        {LEAVES.map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g className="shot-fall" style={step(i, { "--fx": `${(260 - x) * 0.6}px`, "--fr": `${r}deg` } as CSSProperties)}>
              <path d="M-13 0C-6-9 6-9 13 0 6 9-6 9-13 0Z" fill="#160500" />
            </g>
          </g>
        ))}
        <g transform="rotate(38 262 140)">
          <Cut d="M252-120H270L268 82H254Z" fill="#ffc53d" dx={8} dy={12} />
          <Cut d="M261 74C296 74 304 112 300 140 296 172 280 188 261 188S226 172 222 140C218 112 226 74 261 74Z" fill="#ffc53d" dx={8} dy={12} />
          <path d="M261 92C284 92 290 118 286 142 282 164 274 172 261 172S240 164 236 142C232 118 238 92 261 92Z" fill="#2b0c02" />
        </g>
      </g>
    </Frame>
  );
}

const HALF = "M0-150C-66-104-84 34 0 150-22 40-20-66 0-150Z";

function Pods() {
  return (
    <Frame bg="#ffa3cb">
      <circle cx="300" cy="96" r="150" fill="#ff7db4" />
      <path d="M0 470C90 420 260 440 360 500V640H0Z" fill="#c41f6b" />
      <g className="shot-push">
        <g transform="translate(262 214) rotate(34) scale(.82)">
          <Cut d="M0-150C74-104 90 34 0 150-90 34-74-104 0-150Z" fill="#4fc36b" />
          <path d="M0-150C74-104 90 34 0 150 40 40 38-70 0-150Z" fill="#2a8f49" />
          <path d="M-8-128C-36-40-34 50-6 128M-26-104C-56-30-54 30-34 84" fill="none" stroke="#a5f0b4" strokeWidth="6" strokeLinecap="round" />
        </g>
        <g transform="translate(150 372) rotate(-17) scale(1.18)">
          {[[-6, -74], [8, -46], [-9, -18], [7, 10], [-6, 38], [6, 66]].map(([x, y], i) => (
            <g key={y}>
              <path d={`M${x - 14} ${y}c4-15 24-15 28 0-4 15-24 15-28 0z`} fill="#1d0c05" />
              <path d={`M${x - 7} ${y - 4}c3-5 8-6 12-3`} fill="none" stroke="#8a5a3a" strokeWidth="3" strokeLinecap="round" />
              {i === 5 && <circle cx={x} cy={y + 24} r="8" fill="#1d0c05" />}
            </g>
          ))}
          <g className="shot-crack-a">
            <Cut d={HALF} fill="#5fd47c" />
            <path d="M-22-96C-48-26-46 34-22 92" fill="none" stroke="#c4f8cd" strokeWidth="6" strokeLinecap="round" />
          </g>
          <g className="shot-crack-b">
            <g transform="scale(-1 1)"><Cut d={HALF} fill="#36a655" dx={-5} /></g>
            <path d="M24-96C50-26 48 34 24 92" fill="none" stroke="#1f7a3a" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
        {[[70, 560, 0], [292, 548, 60], [236, 596, 130], [120, 604, 30]].map(([x, y, r], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g className="shot-fall" style={step(i + 5, { "--fr": `${r}deg` } as CSSProperties)}><path d="M-13 0c4-14 22-14 26 0-4 14-22 14-26 0z" fill="#1d0c05" /></g>
          </g>
        ))}
      </g>
    </Frame>
  );
}

function Pour() {
  return (
    <Frame bg="#25115c">
      <circle cx="226" cy="362" r="236" fill="#4a1f86" />
      <circle cx="226" cy="362" r="172" fill="#f53d53" />
      <circle cx="226" cy="362" r="116" fill="#ffb029" />
      <rect y="566" width="360" height="74" fill="#0f0630" />
      <g className="shot-push">
        <path d="M196 150C226 152 234 190 234 300V540" fill="none" stroke="#a83208" strokeWidth="15" strokeLinecap="round" />
        <path d="M196 148C222 150 229 190 229 300V540" fill="none" stroke="#ff8a2b" strokeWidth="5" strokeLinecap="round" />
        <Istikan x={232} y={268} s={1.5} id="g-pour" tea={0.8} filling />
        <g transform="translate(10 66) rotate(24 60 80)">
          <Cut d="M-70 60C-70 4-24-14 30-14S116 4 116 60 78 134 24 134-70 116-70 60Z" fill="#80c8ff" />
          <path d="M64-10C102 0 116 20 116 60 116 108 86 128 50 133 84 96 90 34 64-10Z" fill="#3f8fd6" />
          <Cut d="M108 82C160 82 146 34 174 22L184 40C166 52 176 112 104 116Z" fill="#80c8ff" />
          <path d="M-40 62C-40 34-26 16-4 8" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
          <Cut d="M-24-8C-18-42 78-42 84-8Z" fill="#ffe047" dy={4} />
          <circle cx="30" cy="-42" r="12" fill="#ffe047" />
        </g>
      </g>
    </Frame>
  );
}

const Cube = ({ s = 1 }: { s?: number }) => (
  <g transform={`scale(${s})`}>
    <path d="M0-26 26-13V15L0 28-26 15V-13Z" fill="#fff" />
    <path d="M0 0 26-13V15L0 28Z" fill="#b9c9de" />
    <path d="M0 0-26-13V15L0 28Z" fill="#e4ecf6" />
  </g>
);

function TwoGlasses() {
  return (
    <Frame bg="#80c8ff">
      <circle cx="180" cy="300" r="178" fill="#c9e8ff" />
      <path d="M0 500H360V640H0Z" fill="#ffb029" />
      <path d="M0 500H360V516H0Z" fill="#e08a00" />
      <Cut d="M142 0H218V150L180 118 142 150Z" fill="#f53d53" />
      <g className="shot-push">
        <Steam x={102} y={266} s={0.72} />
        <Istikan x={102} y={296} s={1.12} id="g-two-a" />
        <Istikan x={258} y={326} s={1.12} id="g-two-b" />
        <g transform="translate(258 332)"><g className="shot-fall" style={step(2, { "--fr": "50deg" } as CSSProperties)}><Cube s={0.86} /></g></g>
        <g transform="translate(166 590)"><Cube /></g>
        <g transform="translate(206 604)"><Cube s={0.8} /></g>
      </g>
    </Frame>
  );
}

export const shots = [EmptyGlass, Kitchen, TopShot, Pods, Pour, TwoGlasses];
export { Cover };
