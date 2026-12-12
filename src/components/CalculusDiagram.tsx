import type { DiagramKind } from '../types/calculus';

interface CalculusDiagramProps {
  kind: DiagramKind;
}

export function CalculusDiagram({ kind }: CalculusDiagramProps) {
  if (kind === 'trig-triangles') {
    return (
      <figure className="border border-[#E5E5E0] bg-white rounded-md p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Triangle 1: x = a sin theta */}
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 210 125"
              className="w-full max-w-[210px] h-auto"
              role="img"
              aria-label="Segitiga siku-siku untuk x = a sin theta dengan sisi miring a, depan x, samping akar a kuadrat minus x kuadrat"
            >
              <polygon
                points="28,98 168,98 168,26"
                fill="#F4F4F0"
                stroke="#141413"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <polyline points="156,98 156,86 168,86" fill="none" stroke="#8A8982" strokeWidth="1" />
              <path d="M 52,98 A 24,24 0 0 0 49,87" fill="none" stroke="#3F3E3A" strokeWidth="1.5" />
              <text x="58" y="92" fontSize="11" fill="#2A2927" fontStyle="italic" fontFamily="Georgia, serif">
                θ
              </text>
              <text x="86" y="54" fontSize="12" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
                a
              </text>
              <text x="176" y="66" fontSize="12" fill="#141413" fontWeight="600" fontStyle="italic" fontFamily="Georgia, serif">
                x
              </text>
              <text x="72" y="116" fontSize="11" fill="#575652" fontFamily="Georgia, serif">
                √(a² − x²)
              </text>
            </svg>
            <p className="mt-1 text-xs font-mono text-[#575652] tabular-nums">sin θ = x / a</p>
          </div>

          {/* Triangle 2: x = a tan theta */}
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 210 125"
              className="w-full max-w-[210px] h-auto"
              role="img"
              aria-label="Segitiga siku-siku untuk x = a tan theta dengan sisi depan x, samping a, miring akar a kuadrat plus x kuadrat"
            >
              <polygon
                points="28,98 168,98 168,26"
                fill="#F4F4F0"
                stroke="#141413"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <polyline points="156,98 156,86 168,86" fill="none" stroke="#8A8982" strokeWidth="1" />
              <path d="M 52,98 A 24,24 0 0 0 49,87" fill="none" stroke="#3F3E3A" strokeWidth="1.5" />
              <text x="58" y="92" fontSize="11" fill="#2A2927" fontStyle="italic" fontFamily="Georgia, serif">
                θ
              </text>
              <text x="58" y="52" fontSize="11" fill="#575652" fontFamily="Georgia, serif">
                √(a² + x²)
              </text>
              <text x="176" y="66" fontSize="12" fill="#141413" fontWeight="600" fontStyle="italic" fontFamily="Georgia, serif">
                x
              </text>
              <text x="95" y="116" fontSize="12" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
                a
              </text>
            </svg>
            <p className="mt-1 text-xs font-mono text-[#575652] tabular-nums">tan θ = x / a</p>
          </div>

          {/* Triangle 3: x = a sec theta */}
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 210 125"
              className="w-full max-w-[210px] h-auto"
              role="img"
              aria-label="Segitiga siku-siku untuk x = a sec theta dengan sisi miring x, samping a, depan akar x kuadrat minus a kuadrat"
            >
              <polygon
                points="28,98 152,98 152,26"
                fill="#F4F4F0"
                stroke="#141413"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <polyline points="140,98 140,86 152,86" fill="none" stroke="#8A8982" strokeWidth="1" />
              <path d="M 52,98 A 24,24 0 0 0 48,86" fill="none" stroke="#3F3E3A" strokeWidth="1.5" />
              <text x="57" y="92" fontSize="11" fill="#2A2927" fontStyle="italic" fontFamily="Georgia, serif">
                θ
              </text>
              <text x="76" y="54" fontSize="12" fill="#141413" fontWeight="600" fontStyle="italic" fontFamily="Georgia, serif">
                x
              </text>
              <text x="157" y="66" fontSize="10.5" fill="#575652" fontFamily="Georgia, serif">
                √(x²−a²)
              </text>
              <text x="87" y="116" fontSize="12" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
                a
              </text>
            </svg>
            <p className="mt-1 text-xs font-mono text-[#575652] tabular-nums">sec θ = x / a</p>
          </div>
        </div>
        <figcaption className="mt-3 pt-2.5 border-t border-[#ECECE7] text-xs text-[#6B6A64]">
          Fig. 1 — Segitiga siku-siku rujukan untuk mengembalikan rasio trigonometri θ kembali ke variabel x.
        </figcaption>
      </figure>
    );
  }

  if (kind === 'area-slices') {
    return (
      <figure className="border border-[#E5E5E0] bg-white rounded-md p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Vertical slice dx */}
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 240 130"
              className="w-full max-w-[240px] h-auto"
              role="img"
              aria-label="Sketsa irisan vertikal dx antara kurva atas dan kurva bawah"
            >
              <line x1="20" y1="110" x2="220" y2="110" stroke="#A8A69F" strokeWidth="1" />
              <line x1="30" y1="120" x2="30" y2="12" stroke="#A8A69F" strokeWidth="1" />
              <path d="M 42,95 Q 115,15 198,42" fill="none" stroke="#141413" strokeWidth="1.6" />
              <path d="M 42,95 Q 125,95 198,42" fill="none" stroke="#76756F" strokeWidth="1.4" strokeDasharray="3 2" />
              <rect x="112" y="38" width="14" height="47" fill="#141413" fillOpacity="0.12" stroke="#2C2B29" strokeWidth="1.2" />
              <text x="113" y="106" fontSize="10" fill="#141413" fontFamily="monospace">dx</text>
              <text x="132" y="32" fontSize="10" fill="#141413" fontFamily="sans-serif">y_atas</text>
              <text x="132" y="92" fontSize="10" fill="#575652" fontFamily="sans-serif">y_bawah</text>
            </svg>
            <p className="mt-1 text-xs text-[#575652]">Irisan Vertikal (dx): batas atas–bawah konsisten</p>
          </div>

          {/* Horizontal slice dy */}
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 240 130"
              className="w-full max-w-[240px] h-auto"
              role="img"
              aria-label="Sketsa irisan horizontal dy antara kurva kiri dan kurva kanan"
            >
              <line x1="20" y1="110" x2="220" y2="110" stroke="#A8A69F" strokeWidth="1" />
              <line x1="30" y1="120" x2="30" y2="12" stroke="#A8A69F" strokeWidth="1" />
              <path d="M 70,102 Q 48,62 96,24" fill="none" stroke="#76756F" strokeWidth="1.4" strokeDasharray="3 2" />
              <path d="M 70,102 Q 190,82 96,24" fill="none" stroke="#141413" strokeWidth="1.6" />
              <rect x="65" y="58" width="76" height="12" fill="#141413" fillOpacity="0.12" stroke="#2C2B29" strokeWidth="1.2" />
              <text x="12" y="67" fontSize="10" fill="#141413" fontFamily="monospace">dy</text>
              <text x="44" y="49" fontSize="10" fill="#575652" fontFamily="sans-serif">x_kiri</text>
              <text x="148" y="67" fontSize="10" fill="#141413" fontFamily="sans-serif">x_kanan</text>
            </svg>
            <p className="mt-1 text-xs text-[#575652]">Irisan Horizontal (dy): kurva kanan − kiri</p>
          </div>
        </div>
        <figcaption className="mt-3 pt-2.5 border-t border-[#ECECE7] text-xs text-[#6B6A64]">
          Fig. 2 — Pilih orientasi irisan yang menghindari pemecahan daerah menjadi dua integral terpisah.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="border border-[#E5E5E0] bg-white rounded-md p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Washer: Perpendicular */}
        <div className="flex flex-col items-center">
          <svg
            viewBox="0 0 240 130"
            className="w-full max-w-[240px] h-auto"
            role="img"
            aria-label="Diagram metode cincin dengan irisan tegak lurus sumbu putar"
          >
            <line x1="20" y1="98" x2="220" y2="98" stroke="#141413" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="184" y="114" fontSize="10" fill="#575652" fontFamily="sans-serif">sumbu putar</text>
            <path d="M 40,78 Q 115,24 196,40" fill="none" stroke="#141413" strokeWidth="1.5" />
            <path d="M 40,78 Q 118,74 196,68" fill="none" stroke="#76756F" strokeWidth="1.3" />
            <rect x="114" y="42" width="12" height="31" fill="#141413" fillOpacity="0.14" stroke="#2C2B29" strokeWidth="1.2" />
            <line x1="106" y1="98" x2="106" y2="42" stroke="#2C2B29" strokeWidth="1" />
            <text x="93" y="64" fontSize="10" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">R</text>
            <line x1="133" y1="98" x2="133" y2="73" stroke="#76756F" strokeWidth="1" />
            <text x="137" y="89" fontSize="10" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">r</text>
          </svg>
          <p className="mt-1 text-xs text-[#575652]">Cakram / Cincin: irisan tegak lurus sumbu</p>
        </div>

        {/* Cylindrical Shell: Parallel */}
        <div className="flex flex-col items-center">
          <svg
            viewBox="0 0 240 130"
            className="w-full max-w-[240px] h-auto"
            role="img"
            aria-label="Diagram metode kulit tabung dengan irisan sejajar sumbu putar"
          >
            <line x1="48" y1="14" x2="48" y2="116" stroke="#141413" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="25" y1="104" x2="215" y2="104" stroke="#A8A69F" strokeWidth="1" />
            <text x="14" y="24" fontSize="10" fill="#575652" fontFamily="sans-serif">sumbu</text>
            <path d="M 68,104 Q 130,12 195,104" fill="none" stroke="#141413" strokeWidth="1.5" />
            <rect x="134" y="54" width="12" height="50" fill="#141413" fillOpacity="0.14" stroke="#2C2B29" strokeWidth="1.2" />
            <line x1="48" y1="78" x2="134" y2="78" stroke="#3F3E3A" strokeWidth="1" strokeDasharray="2 2" />
            <text x="84" y="73" fontSize="10" fill="#2A2927" fontStyle="italic" fontFamily="Georgia, serif">jari-jari r</text>
            <text x="150" y="82" fontSize="10" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">tinggi h</text>
          </svg>
          <p className="mt-1 text-xs text-[#575652]">Kulit Tabung (Shell): irisan sejajar sumbu</p>
        </div>
      </div>
      <figcaption className="mt-3 pt-2.5 border-t border-[#ECECE7] text-xs text-[#6B6A64]">
        Fig. 3 — Aturan praktis: tentukan orientasi irisan dx/dy yang paling mudah, lalu cocokkan posisinya terhadap sumbu putar.
      </figcaption>
    </figure>
  );
}
