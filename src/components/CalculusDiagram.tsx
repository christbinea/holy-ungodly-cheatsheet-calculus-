import type { DiagramKind } from '../types/calculus';
import { ArcLengthDiagram } from './diagrams/ArcLengthDiagram';
import { AreaSlicesDiagram } from './diagrams/AreaSlicesDiagram';
import { SurfaceAreaDiagram } from './diagrams/SurfaceAreaDiagram';
import { VolumeMethodsDiagram } from './diagrams/VolumeMethodsDiagram';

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
    return <AreaSlicesDiagram />;
  }

  if (kind === 'volume-methods') {
    return <VolumeMethodsDiagram />;
  }

  if (kind === 'arc-length') {
    return <ArcLengthDiagram />;
  }

  return <SurfaceAreaDiagram />;
}
