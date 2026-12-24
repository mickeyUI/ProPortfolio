import type { ProjectKind } from "../data";

const S = "rgba(255,255,255,";

/** Stylised monochrome "screenshots" for each project. Swap for real images in <Work/> when ready. */
export default function ProjectArt({ kind }: { kind: ProjectKind }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${kind} preview`}>
      <rect width="400" height="300" fill="#101012" />
      {/* window chrome */}
      <rect x="0" y="0" width="400" height="24" fill="#17171a" />
      {[12, 26, 40].map((x) => (
        <circle key={x} cx={x} cy="12" r="3.2" fill={`${S}0.2)`} />
      ))}
      <rect x="140" y="7" width="120" height="10" rx="5" fill={`${S}0.07)`} />

      {kind === "docs" && (
        <g>
          <rect x="0" y="24" width="86" height="276" fill="#131315" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x="12" y={46 + i * 22} width={i === 1 ? 62 : 48 + (i % 3) * 8} height="7" rx="3.5" fill={`${S}${i === 1 ? 0.5 : 0.12})`} />
          ))}
          <rect x="104" y="42" width="150" height="238" rx="4" fill="#18181b" stroke={`${S}0.08)`} />
          {Array.from({ length: 14 }).map((_, i) => (
            <rect key={i} x="118" y={58 + i * 15} width={i % 5 === 4 ? 70 : 122 - (i % 3) * 12} height="5" rx="2.5" fill={`${S}${i === 5 || i === 6 ? 0.55 : 0.12})`} />
          ))}
          <rect x="270" y="42" width="116" height="238" rx="4" fill="#141416" stroke={`${S}0.08)`} />
          <rect x="282" y="58" width="80" height="26" rx="8" fill={`${S}0.1)`} />
          <rect x="296" y="94" width="78" height="52" rx="8" fill={`${S}0.82)`} />
          <rect x="304" y="104" width="58" height="5" rx="2.5" fill="#111" />
          <rect x="304" y="116" width="44" height="5" rx="2.5" fill="#111" />
          <rect x="304" y="128" width="52" height="5" rx="2.5" fill="#111" />
          <rect x="296" y="156" width="34" height="14" rx="7" fill="none" stroke={`${S}0.4)`} />
          <rect x="336" y="156" width="34" height="14" rx="7" fill="none" stroke={`${S}0.4)`} />
          <rect x="282" y="248" width="92" height="20" rx="10" fill={`${S}0.07)`} />
        </g>
      )}

      {kind === "sensor" && (
        <g>
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1="24" x2="376" y1={50 + i * 36} y2={50 + i * 36} stroke={`${S}0.06)`} />
          ))}
          <polyline fill="none" stroke={`${S}0.9)`} strokeWidth="1.6" points="24,170 56,160 88,176 120,120 152,134 184,96 216,118 248,84 280,110 312,92 344,126 376,104" />
          <polyline fill="none" stroke={`${S}0.35)`} strokeWidth="1.2" strokeDasharray="3 4" points="24,210 56,206 88,214 120,196 152,200 184,188 216,192 248,180 280,186 312,176 344,184 376,172" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${24 + i * 120},236)`}>
              <rect width="108" height="48" rx="4" fill="#17171a" stroke={`${S}0.08)`} />
              <rect x="10" y="10" width="34" height="5" rx="2.5" fill={`${S}0.3)`} />
              <rect x="10" y="24" width={46 + i * 10} height="12" rx="3" fill={`${S}0.8)`} />
            </g>
          ))}
          <circle cx="344" cy="126" r="5" fill="#101012" stroke="white" strokeWidth="1.5" />
        </g>
      )}

      {kind === "api" && (
        <g fontFamily="monospace" fontSize="9.5">
          {[
            ["POST", "/v1/schedules", "201", 0.9],
            ["GET", "/v1/slots?week=24", "200", 0.6],
            ["PATCH", "/v1/schedules/8f2", "200", 0.6],
            ["WS", "/stream/availability", "101", 0.45],
            ["GET", "/v1/conflicts", "200", 0.6],
            ["DELETE", "/v1/schedules/c91", "204", 0.45],
          ].map(([m, p, c, o], i) => (
            <g key={i} transform={`translate(20,${44 + i * 22})`} opacity={Number(o) + 0.1}>
              <text fill="white" opacity="0.5">{m}</text>
              <text x="52" fill="white">{p}</text>
              <text x="190" fill="white" opacity="0.5">{c}</text>
              <rect x="222" y="-7" width={20 + ((i * 37) % 70)} height="5" rx="2.5" fill="white" opacity="0.7" />
            </g>
          ))}
          <g transform="translate(20,190)">
            {Array.from({ length: 36 }).map((_, i) => {
              const hh = 8 + Math.abs(Math.sin(i * 0.7) * 44) + (i % 5) * 3;
              return <rect key={i} x={i * 10} y={90 - hh} width="6" height={hh} rx="1" fill={`${S}${i > 28 ? 0.8 : 0.22})`} />;
            })}
          </g>
        </g>
      )}

      {kind === "ocr" && (
        <g>
          <rect x="30" y="44" width="200" height="236" fill="#1b1b1e" stroke={`${S}0.08)`} />
          <text x="46" y="92" fontSize="26" fill="white" opacity="0.88">ሰላም ለኢትዮጵያ</text>
          <text x="46" y="132" fontSize="20" fill="white" opacity="0.6">ፊደል ፕሮጀክት</text>
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x="46" y={152 + i * 15} width={140 - (i % 3) * 22} height="4" rx="2" fill={`${S}0.13)`} />
          ))}
          <rect x="42" y="68" width="150" height="34" fill="none" stroke="white" strokeDasharray="4 3" />
          <rect x="42" y="110" width="110" height="28" fill="none" stroke={`${S}0.4)`} strokeDasharray="4 3" />
          <rect x="250" y="44" width="124" height="236" rx="4" fill="#141416" stroke={`${S}0.08)`} />
          <rect x="262" y="58" width="50" height="5" rx="2.5" fill={`${S}0.35)`} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x="262" y={78 + i * 38} width="100" height="28" rx="4" fill={`${S}0.05)`} />
              <rect x="270" y={88 + i * 38} width={20 + i * 10} height="8" rx="4" fill={`${S}${0.9 - i * 0.14})`} />
            </g>
          ))}
        </g>
      )}

      {kind === "solar" && (
        <g>
          <path d="M40 232 A160 160 0 0 1 360 232" fill="none" stroke={`${S}0.25)`} strokeDasharray="3 5" />
          <circle cx="262" cy="108" r="18" fill="white" />
          <circle cx="262" cy="108" r="30" fill="none" stroke={`${S}0.2)`} />
          <line x1="40" x2="360" y1="232" y2="232" stroke={`${S}0.18)`} />
          <g transform="translate(160,222) rotate(-24)">
            <rect x="-52" y="-8" width="104" height="10" rx="2" fill="#26262a" stroke={`${S}0.7)`} />
            {[-26, 0, 26].map((x) => (
              <line key={x} x1={x} x2={x} y1="-8" y2="2" stroke={`${S}0.4)`} />
            ))}
          </g>
          <rect x="156" y="226" width="8" height="30" fill={`${S}0.3)`} />
          <g transform="translate(24,262)">
            <rect width="352" height="26" rx="4" fill="#17171a" />
            <rect x="10" y="10" width="60" height="5" rx="2.5" fill={`${S}0.3)`} />
            <rect x="260" y="9" width="82" height="8" rx="4" fill={`${S}0.8)`} />
          </g>
          <text x="40" y="62" fontFamily="monospace" fontSize="11" fill="white" opacity="0.7">AZ 142.6°  EL 46.1°</text>
        </g>
      )}
    </svg>
  );
}
