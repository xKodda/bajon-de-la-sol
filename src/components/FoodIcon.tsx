import type { CSSProperties, ReactNode } from "react";

// Ilustraciones propias (SVG, 48×48) de cada ingrediente, bebida y categoría.
// Livianas, nítidas en cualquier pantalla y sin depender de fotos de terceros.
// Las clases `food-steam` y `food-fizz` animan el vapor y las burbujas (ver globals.css).

const round = { strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;
const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

/** Pocillo de greda con un relleno encima (salsas, chucrut, cebolla caramelizada). */
function Bowl({ children, drip }: { children: ReactNode; drip?: string }) {
  return (
    <>
      {children}
      <path d="M8 26c0 9 7 15 16 15s16-6 16-15c-2 3-9 5-16 5S10 29 8 26z" fill="#e8dcc6" />
      <path d="M13 33c3 3 7 4.5 11 4.5" {...round} stroke="#fff" strokeOpacity=".55" strokeWidth="1.6" />
      {drip && <path d="M31 30.3v4.2a1.6 1.6 0 0 0 3.2 0v-5.3z" fill={drip} />}
    </>
  );
}

function Mound({ color }: { color: string }) {
  return <path d="M8 26c1-6 8-10 16-10s15 4 16 10c-2 3-9 5-16 5S10 29 8 26z" fill={color} />;
}

function Puddle({ color, shine }: { color: string; shine: string }) {
  return (
    <>
      <ellipse cx="24" cy="26" rx="16" ry="5" fill={color} />
      <ellipse cx="19" cy="25" rx="5" ry="1.4" fill={shine} />
    </>
  );
}

function Cheese({ top, front, hole }: { top: string; front: string; hole: string }) {
  return (
    <>
      <path d="M6 29L36 15l6 6z" fill={top} />
      <path d="M6 29l36-8v14L6 39z" fill={front} />
      <ellipse cx="17" cy="33" rx="2.6" ry="2.2" fill={hole} />
      <ellipse cx="29" cy="29.5" rx="2" ry="1.7" fill={hole} />
      <ellipse cx="36.5" cy="31" rx="1.3" ry="1.2" fill={hole} />
      <ellipse cx="31" cy="19.6" rx="2" ry=".9" fill={hole} />
    </>
  );
}

/** Botella plástica; `scale` la achica desde la base: se ve cuál es más grande. */
function Bottle({ scale, body, label, cap, shine = ".25" }: { scale: number; body: string; label: string; cap: string; shine?: string }) {
  return (
    <g transform={`translate(24 45) scale(${scale}) translate(-24 -45)`}>
      <rect x="20.5" y="3.5" width="7" height="5.5" rx="1.3" fill={cap} />
      <path d="M21 9h6v2.5c0 2.5 7 4.5 7 10V41a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V21.5c0-5.5 7-7.5 7-10z" fill={body} stroke="#fff" strokeOpacity=".35" strokeWidth="1.3" />
      <rect x="14" y="25" width="20" height="9" fill={label} />
      <rect x="17" y="17" width="2.4" height="24" rx="1.2" fill="#fff" opacity={shine} />
    </g>
  );
}

function Fizz({ color, at }: { color: string; at: [number, number, number][] }) {
  return (
    <g fill={color}>
      {at.map(([cx, cy, r], i) => (
        <circle key={i} className="food-fizz" style={delay(i * 0.45)} cx={cx} cy={cy} r={r} />
      ))}
    </g>
  );
}

function Steam({ xs }: { xs: number[] }) {
  return (
    <g {...round} stroke="#efe5d6" strokeWidth="2">
      {xs.map((x, i) => (
        <path key={x} className="food-steam" style={delay(i * 0.7)} d={`M${x} 16c-2-2.5 2-4.5 0-7`} />
      ))}
    </g>
  );
}

function HotDog({ filling }: { filling: ReactNode }) {
  return (
    <>
      <rect x="4" y="21" width="40" height="14" rx="7" fill="#d9954c" />
      {filling}
      <path d="M8 21c3-3 6 1 9-1s6 1 9-1 6 1 9-1 5 1 5 1" {...round} stroke="#8cc63f" strokeWidth="4" />
      <g fill="#e8402f">
        <circle cx="13" cy="19" r="2" />
        <circle cx="22" cy="18.5" r="2" />
        <circle cx="31" cy="19" r="2" />
      </g>
      <path d="M9 18l3-2 3 2 3-2 3 2 3-2 3 2 3-2 3 2 3-2 3 2" {...round} stroke="#fff8e6" strokeWidth="1.5" />
      <path d="M5 28h38c0 5-3 9-8 9H13c-5 0-8-4-8-9z" fill="#ecb062" />
    </>
  );
}

const ICONS = {
  // ---------- agregados ----------
  tomate: (
    <>
      <ellipse cx="24" cy="28" rx="17" ry="15" fill="#e8402f" />
      <ellipse cx="16.5" cy="23" rx="4.2" ry="2.6" fill="#fff" opacity=".35" transform="rotate(-35 16.5 23)" />
      <path d="M24 16c-2-3-6-3-8-2 2 1 3 2 4 3-2 1-3 3-3 4 2-1 4-2 7-2s5 1 7 2c0-1-1-3-3-4 1-1 2-2 4-3-2-1-6-1-8 2z" fill="#3f9b3a" />
      <path d="M24 16v-6" {...round} stroke="#3f9b3a" strokeWidth="2.4" />
    </>
  ),
  palta: (
    <>
      <path d="M24 4c-6 0-9 7-11 14-4 6-6 10-6 14 0 7 7 12 17 12s17-5 17-12c0-4-2-8-6-14C33 11 30 4 24 4z" fill="#2f6b2a" />
      <path d="M24 8.5c-4 0-7 6-8.5 12.5C12 26.5 10.5 30 10.5 33c0 5 6 8.5 13.5 8.5s13.5-3.5 13.5-8.5c0-3-1.5-6.5-5-12C31 14.5 28 8.5 24 8.5z" fill="#c6e07a" />
      <circle cx="24" cy="31" r="7" fill="#8a5a2b" />
      <circle cx="21.6" cy="28.6" r="2" fill="#b47c45" />
    </>
  ),
  choclo: (
    <g transform="rotate(30 24 24)">
      <ellipse cx="24" cy="21" rx="8" ry="16" fill="#e2a114" />
      <g stroke="#ffd54a" strokeWidth="3.6" strokeDasharray="3 1">
        <path d="M19.6 9v24" />
        <path d="M24 6v30" />
        <path d="M28.4 9v24" />
      </g>
      <path d="M24 45c-9-4-13-13-10-23 2 7 5 13 10 17z" fill="#6fb33f" />
      <path d="M24 45c9-4 13-13 10-23-2 7-5 13-10 17z" fill="#4e9a2e" />
    </g>
  ),
  tocino: (
    <>
      {[10, 24].map((y) => (
        <g key={y} transform={`translate(0 ${y - 16})`}>
          <path d="M6 16q6-6 12 0t12 0 12 0v9q-6 6-12 0t-12 0-12 0z" fill="#c9503a" />
          <path d="M6 20.5q6-6 12 0t12 0 12 0" fill="none" stroke="#f6cdb0" strokeWidth="2.2" />
        </g>
      ))}
    </>
  ),
  cheddar: <Cheese top="#ffb347" front="#f08c1a" hole="#c96d0c" />,
  queso: <Cheese top="#fbe38e" front="#f2cb52" hole="#cfa52e" />,
  champinon: (
    <>
      <path d="M18 29h12l1 10c0 2.5-2 4-7 4s-7-1.5-7-4z" fill="#f1e3cc" />
      <path d="M8 26c0-10 7-16 16-16s16 6 16 16c0 2-2 3.5-4 3.5H12c-2 0-4-1.5-4-3.5z" fill="#a8724a" />
      <g fill="#c99a72">
        <circle cx="17" cy="19" r="2.2" />
        <circle cx="27" cy="16" r="1.6" />
        <circle cx="32" cy="22" r="2" />
      </g>
    </>
  ),
  cebolla: (
    <>
      <path d="M24 7c-1 4-3 6-7 9-5 4-9 8-9 14 0 8 7 13 16 13s16-5 16-13c0-6-4-10-9-14-4-3-6-5-7-9z" fill="#9c4a8c" />
      <g {...round} stroke="#c97fb9" strokeWidth="1.6">
        <path d="M24 12c-3 6-9 9-9 19 0 6 4 10 9 11.5" />
        <path d="M24 12c3 6 9 9 9 19 0 6-4 10-9 11.5" />
      </g>
      <path d="M21 44l-1 2.5M24 44v3M27 44l1 2.5" {...round} stroke="#e9d7b7" strokeWidth="1.6" />
    </>
  ),
  cebollaCaramelizada: (
    <Bowl>
      <Mound color="#a9561f" />
      <g {...round} strokeWidth="2.4">
        <path d="M13 24c3-4 6-1 9-4s6 1 8-2" stroke="#e39a4a" />
        <path d="M15 27c3-3 6 0 9-2s5 0 9-3" stroke="#7f3a14" />
        <path d="M20 21c2-1 4 0 6-1" stroke="#f2b768" />
      </g>
    </Bowl>
  ),
  lechuga: (
    <>
      <path d="M24 42c-10 0-17-7-17-15 0-4 2-6 4-7-1-4 2-8 6-8 1-3 4-5 7-5s6 2 7 5c4 0 7 4 6 8 2 1 4 3 4 7 0 8-7 15-17 15z" fill="#6db33f" />
      <path d="M24 38c-7 0-12-5-12-11 0-3 1.5-4.5 3-5-.5-3 1.5-5.5 4.5-5.5.7-2 2.5-3.5 4.5-3.5s3.8 1.5 4.5 3.5c3 0 5 2.5 4.5 5.5 1.5.5 3 2 3 5 0 6-5 11-12 11z" fill="#a5d96a" />
      <path d="M24 42V16M24 29l-7-6M24 29l7-6M24 35l-8-4M24 35l8-4" {...round} stroke="#5a9a32" strokeWidth="1.4" />
    </>
  ),
  pepinillo: (
    <>
      <g transform="rotate(-35 20 22)">
        <rect x="6" y="15" width="28" height="13" rx="6.5" fill="#6f9a2e" />
        <g fill="#8cb84a">
          <circle cx="12" cy="19" r="1.2" />
          <circle cx="18" cy="24" r="1.2" />
          <circle cx="24" cy="18.5" r="1.2" />
          <circle cx="29" cy="23.5" r="1.2" />
        </g>
      </g>
      <circle cx="35" cy="35" r="7.5" fill="#6f9a2e" />
      <circle cx="35" cy="35" r="6" fill="#cfe394" />
      <g fill="#93b44c">
        <circle cx="35" cy="32" r="1" />
        <circle cx="32.5" cy="36.5" r="1" />
        <circle cx="37.5" cy="36.5" r="1" />
      </g>
    </>
  ),
  porotoVerde: (
    <g {...round} strokeWidth="5">
      <path d="M8 36c8-2 18-10 30-26" stroke="#4fa83a" />
      <path d="M13 41c10-4 20-12 28-24" stroke="#3d8f2c" />
      <path d="M6 30c7-2 14-8 22-20" stroke="#6cc04f" />
    </g>
  ),
  vienesa: (
    <g transform="rotate(-20 24 24)">
      <rect x="6" y="18" width="36" height="12" rx="6" fill="#c45a36" />
      <path d="M12 21.5h22" {...round} stroke="#ea8d63" strokeWidth="2" />
      <path d="M6.5 24h-2M43.5 24h-2" {...round} stroke="#9c3f22" strokeWidth="2" />
    </g>
  ),
  carne: (
    <>
      <path d="M9 21c3-7 13-10 22-8 8 2 12 8 10 15-2 7-9 11-18 11-9 0-15-4-16-10-.5-3 .5-5.5 2-8z" fill="#b3362f" stroke="#f1d5c5" strokeWidth="2.5" />
      <path d="M15 25c4-2 6 2 10 0s6-4 9-2M17 32c3-1 5 1 8 0" {...round} stroke="#d9665c" strokeWidth="1.5" />
      <circle cx="31" cy="20" r="3" fill="#f1d5c5" />
    </>
  ),
  hamburguesa: (
    <>
      <ellipse cx="24" cy="28" rx="17" ry="8" fill="#5b2e19" />
      <ellipse cx="24" cy="25" rx="17" ry="8" fill="#8a4a2b" />
      <path d="M13 23l5 5M20 20l7 8M28 19l6 6" {...round} stroke="#5b2e19" strokeWidth="2.2" />
      <ellipse cx="17" cy="21.5" rx="4" ry="1.4" fill="#fff" opacity=".15" />
    </>
  ),

  // ---------- ingredientes de las preparaciones ----------
  mayo: (
    <>
      <ellipse cx="24" cy="37" rx="14" ry="5" fill="#f3e6c0" />
      <ellipse cx="24" cy="35" rx="13" ry="5" fill="#fbf3dc" />
      <ellipse cx="24" cy="29" rx="10" ry="4.5" fill="#fbf3dc" stroke="#eadcb4" strokeWidth="1" />
      <ellipse cx="24" cy="23.5" rx="7" ry="4" fill="#fbf3dc" stroke="#eadcb4" strokeWidth="1" />
      <path d="M20 21c2-5 4-8 5-11 .5 3 2 7 3 11z" fill="#fbf3dc" />
    </>
  ),
  americana: (
    <Bowl>
      <Mound color="#c7bf45" />
      <path d="M15 24h3M22 21.5h3M29 24h3M19 27h2.5M26 26.5h3" {...round} stroke="#6f8f2a" strokeWidth="2" />
    </Bowl>
  ),
  chucrut: (
    <Bowl>
      <Mound color="#efe6b0" />
      <path d="M13 24c3-2 5 1 8-1s5 1 8-1 4 0 6 0M17 20.5c2-1 4 1 7-1s4 0 6 0" {...round} stroke="#c9b95c" strokeWidth="1.5" />
    </Bowl>
  ),
  ajiVerde: (
    <>
      <path d="M13 15c2-2 5-1 6 1 4 8 12 17 22 21 2 1 1 3-1 3-14 0-24-10-27-22z" fill="#3f9e35" />
      <path d="M17 20c3 7 9 13 17 16" {...round} stroke="#79c95f" strokeWidth="1.6" />
      <path d="M13 15c-1-2.5-1-5 1.5-7" {...round} stroke="#5b7f2c" strokeWidth="2.4" />
    </>
  ),
  huevo: (
    <>
      <path d="M9 27c-1-7 5-13 12-12 5-5 14-3 17 3 5 2 5 10 0 13-2 5-10 7-15 4-7 2-14-1-14-8z" fill="#fffaf0" />
      <circle cx="24" cy="25" r="7" fill="#f7b51e" />
      <circle cx="21.5" cy="22.5" r="2" fill="#fff" opacity=".6" />
    </>
  ),
  papas: (
    <>
      <g fill="#f7c948">
        <rect x="13" y="8" width="4" height="20" rx="1" transform="rotate(-10 15 18)" />
        <rect x="18.5" y="5" width="4" height="22" rx="1" transform="rotate(-3 20 16)" />
        <rect x="24" y="6" width="4" height="22" rx="1" transform="rotate(5 26 17)" />
        <rect x="29.5" y="9" width="4" height="19" rx="1" transform="rotate(12 31 18)" />
      </g>
      <g fill="#e9b231">
        <rect x="21" y="11" width="4" height="16" rx="1" transform="rotate(-6 23 19)" />
        <rect x="27" y="12" width="4" height="15" rx="1" transform="rotate(3 29 19)" />
      </g>
      <path d="M11 22h26l-3.5 21h-19z" fill="#d8382c" />
      <path d="M11 22h26l-.6 3.5H11.6z" fill="#b52a20" />
      <circle cx="24" cy="33" r="3.2" fill="#f5a623" />
    </>
  ),
  aceituna: (
    <>
      <ellipse cx="19" cy="26" rx="9" ry="11" transform="rotate(-25 19 26)" fill="#7f8f2a" />
      <ellipse cx="15.2" cy="17.6" rx="3" ry="2.2" transform="rotate(-25 15.2 17.6)" fill="#d8402f" />
      <ellipse cx="31" cy="29" rx="8.5" ry="10.5" transform="rotate(20 31 29)" fill="#93a33a" />
      <ellipse cx="34.2" cy="20.4" rx="2.8" ry="2" transform="rotate(20 34.2 20.4)" fill="#d8402f" />
      <ellipse cx="27" cy="31" rx="1.6" ry="3" transform="rotate(20 27 31)" fill="#fff" opacity=".3" />
    </>
  ),
  bbq: (
    <Bowl>
      <Puddle color="#6e2414" shine="#a2432a" />
    </Bowl>
  ),
  salsaQueso: (
    <Bowl drip="#f4b63a">
      <Puddle color="#f4b63a" shine="#ffd978" />
    </Bowl>
  ),

  // ---------- bebidas ----------
  lata: (
    <>
      <rect x="14" y="9" width="20" height="32" rx="4" fill="#d8312c" />
      <rect x="14" y="9" width="20" height="5" rx="2.5" fill="#c9ced6" />
      <rect x="14" y="37" width="20" height="4" rx="2" fill="#aeb4bd" />
      <path d="M14 25c5-4 11 4 20-1v5c-9 5-15-3-20 1z" fill="#fff" opacity=".9" />
      <rect x="17" y="15" width="2.4" height="20" rx="1.2" fill="#fff" opacity=".25" />
      <Fizz color="#ffd9d0" at={[[19, 7, 1.3], [25, 6, 1], [30, 7.5, 1.1]]} />
    </>
  ),
  express: <Bottle scale={0.7} body="#7a3a1e" label="#d8312c" cap="#d8312c" />,
  botella1: <Bottle scale={0.78} body="#7a3a1e" label="#d8312c" cap="#d8312c" />,
  botella15: <Bottle scale={0.86} body="#7a3a1e" label="#d8312c" cap="#d8312c" />,
  botella25: <Bottle scale={0.93} body="#7a3a1e" label="#d8312c" cap="#d8312c" />,
  botella3: <Bottle scale={1} body="#7a3a1e" label="#d8312c" cap="#d8312c" />,
  agua: <Bottle scale={0.85} body="#9fdcf5" label="#e9f7fd" cap="#2f7fd0" shine=".55" />,
  jugo: (
    <>
      <path d="M13 14l5-3h17l-5 3z" fill="#fffaf0" />
      <path d="M30 14l5-3v29l-5 3z" fill="#e1cfa6" />
      <rect x="13" y="14" width="17" height="29" rx="1.2" fill="#fff3d6" />
      <circle cx="21.5" cy="30" r="5.2" fill="#ff8a1f" />
      <path d="M22 24.6c1-2 3-3 5-2-1 2-3 3-5 2z" fill="#4e9a2e" />
      <path d="M27 12.5l2-9 4 1" {...round} stroke="#e8402f" strokeWidth="2" />
    </>
  ),
  energetica: (
    <>
      <rect x="16" y="7" width="16" height="35" rx="3.5" fill="#22345e" />
      <rect x="16" y="7" width="16" height="4.5" rx="2.2" fill="#c9ced6" />
      <path d="M26.5 14l-7 12h5l-3 10 8-13h-5l3-9z" fill="#f5d000" />
      <Fizz color="#cfe0ff" at={[[20, 5, 1.1], [26, 4, 1], [29, 5.5, 0.9]]} />
    </>
  ),
  te: (
    <>
      <Steam xs={[17, 24]} />
      <ellipse cx="22" cy="41" rx="15" ry="3" fill="#d9cbb6" />
      <path d="M34 25h2a4 4 0 0 1 0 8h-3" {...round} stroke="#f3ead8" strokeWidth="3" />
      <path d="M10 22h24v6c0 7-5 12-12 12s-12-5-12-12z" fill="#f3ead8" />
      <ellipse cx="22" cy="22" rx="12" ry="2.5" fill="#b8641f" />
      <path d="M28 22c2-4 4-6 7-6" {...round} stroke="#cbb89a" strokeWidth="1" />
      <rect x="33" y="13" width="6" height="7" rx="1" fill="#e8402f" transform="rotate(10 36 16)" />
    </>
  ),
  cafe: (
    <>
      <Steam xs={[18, 25]} />
      <path d="M33 21h2.5a5 5 0 0 1 0 10H32" {...round} stroke="#c0603a" strokeWidth="3" />
      <path d="M11 17h22v18a6 6 0 0 1-6 6H17a6 6 0 0 1-6-6z" fill="#c0603a" />
      <ellipse cx="22" cy="17" rx="11" ry="2.5" fill="#4a2a17" />
      <path d="M22 33c-3-2-5-3.5-5-5.5a2.5 2.5 0 0 1 5-1 2.5 2.5 0 0 1 5 1c0 2-2 3.5-5 5.5z" fill="#fff" opacity=".85" />
    </>
  ),

  // ---------- categorías ----------
  burger: (
    <>
      <path d="M9 34h30v2c0 3-3 5-6 5H15c-3 0-6-2-6-5z" fill="#d98c3a" />
      <rect x="8" y="27" width="32" height="7" rx="3.5" fill="#6b3720" />
      <path d="M9 26h30l-4 5-4-3H9z" fill="#ffc93c" />
      <path d="M7 22h34v2c-2 2-4-1-6 1s-4-1-6 1-4-1-6 1-4-1-6 1-4-1-6 1-4-1-4 0z" fill="#7cc04a" />
      <path d="M8 22c0-8 7-13 16-13s16 5 16 13z" fill="#e7a04a" />
      <g fill="#fff3d6">
        <ellipse cx="18" cy="14.5" rx="1.4" ry=".8" />
        <ellipse cx="25" cy="12.5" rx="1.4" ry=".8" />
        <ellipse cx="31" cy="15.5" rx="1.4" ry=".8" />
        <ellipse cx="21" cy="18" rx="1.4" ry=".8" />
        <ellipse cx="28" cy="18.5" rx="1.4" ry=".8" />
      </g>
    </>
  ),
  hotdog: <HotDog filling={<rect x="2" y="20" width="44" height="7" rx="3.5" fill="#c45a36" />} />,
  as: <HotDog filling={<path d="M3 23l4-3 5 2 5-2 5 2 5-2 5 2 5-2 5 2 3 3-3 3H6z" fill="#8c3d26" />} />,
  churrasco: (
    <>
      <path d="M7 32h34c0 5-4 8-9 8H16c-5 0-9-3-9-8z" fill="#e0a75e" />
      <path d="M6 28.5h36l-1 4H7z" fill="#8c3d26" />
      <rect x="9" y="26" width="30" height="3" rx="1.5" fill="#e8402f" />
      <path d="M8 24h32c0 2-2 3-4 3H12c-2 0-4-1-4-3z" fill="#9bd04f" />
      <path d="M8 24c0-8 7-12 16-12s16 4 16 12z" fill="#eab36a" />
      <g fill="#fff8e6" opacity=".7">
        <circle cx="17" cy="17" r=".9" />
        <circle cx="24" cy="15" r=".9" />
        <circle cx="30" cy="18" r=".9" />
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>;

export type FoodIconName = keyof typeof ICONS;

export function isFoodIcon(name: unknown): name is FoodIconName {
  return typeof name === "string" && name in ICONS;
}

/** Nombre para mostrar de cada ingrediente (tooltip). */
export const INGREDIENT_LABELS: Partial<Record<FoodIconName, string>> = {
  tomate: "Tomate",
  palta: "Palta",
  mayo: "Mayo",
  americana: "Americana",
  chucrut: "Chucrut",
  porotoVerde: "Poroto verde",
  ajiVerde: "Ají verde",
  queso: "Queso",
  cheddar: "Queso cheddar",
  papas: "Papas fritas",
  cebolla: "Cebolla",
  huevo: "Huevo frito",
  hamburguesa: "Hamburguesa",
  champinon: "Champiñones",
  cebollaCaramelizada: "Cebolla caramelizada",
  tocino: "Tocino",
  salsaQueso: "Salsa de queso",
  lechuga: "Lechuga",
  pepinillo: "Pepinillos",
  aceituna: "Aceitunas",
  bbq: "Salsa barbecue",
  vienesa: "Vienesa",
};

export function FoodIcon({ name, className }: { name: FoodIconName; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className={className}>
      {ICONS[name]}
    </svg>
  );
}
