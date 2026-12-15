import { useId, useState } from 'react';
import {
  AREA_DX,
  AREA_DY,
  buildFunctionPathX,
  buildFunctionPathY,
  buildRegionPathX,
  buildRegionPathY,
  createPlotter,
  fmt,
} from '../../utils/diagramGeometry';
import { MathTex } from '../MathTex';
import { RichMathText } from '../RichMathText';

export function AreaSlicesDiagram() {
  const uid = useId().replace(/:/g, '');
  // Normalized slice progress t in [0.15, 0.85] drives both dx and dy panels cleanly
  const [t, setT] = useState(0.5);

  // Panel 1: Vertical slice dx -> y_atas = 2x, y_bawah = x^2 on [0, 2]
  const pDx = createPlotter(
    { xMin: -0.35, xMax: 2.55, yMin: -0.6, yMax: 4.65 },
    { left: 32, top: 16, width: 238, height: 156 }
  );
  const x0 = AREA_DX.a + t * (AREA_DX.b - AREA_DX.a);
  const dxWidth = 0.14;
  const xSliceL = x0 - dxWidth / 2;
  const xSliceR = x0 + dxWidth / 2;
  const yTopVal = AREA_DX.yTop(x0);
  const yBotVal = AREA_DX.yBottom(x0);
  const hDx = yTopVal - yBotVal;

  const dxRegion = buildRegionPathX(pDx, AREA_DX.yTop, AREA_DX.yBottom, AREA_DX.a, AREA_DX.b, 64);
  const dxTopCurve = buildFunctionPathX(pDx, AREA_DX.yTop, -0.1, 2.2, 48);
  const dxBotCurve = buildFunctionPathX(pDx, AREA_DX.yBottom, -0.15, 2.15, 64);

  // Panel 2: Horizontal slice dy -> x_kanan = y + 1, x_kiri = (y - 1)^2 on y in [0, 3]
  const pDy = createPlotter(
    { xMin: -0.55, xMax: 4.85, yMin: -0.45, yMax: 3.55 },
    { left: 34, top: 16, width: 236, height: 156 }
  );
  const y0 = AREA_DY.c + t * (AREA_DY.d - AREA_DY.c);
  const dyHeight = 0.22;
  const ySliceBot = y0 - dyHeight / 2;
  const ySliceTop = y0 + dyHeight / 2;
  const xRightVal = AREA_DY.xRight(y0);
  const xLeftVal = AREA_DY.xLeft(y0);
  const wDy = xRightVal - xLeftVal;

  const dyRegion = buildRegionPathY(pDy, AREA_DY.xRight, AREA_DY.xLeft, AREA_DY.c, AREA_DY.d, 64);
  const dyRightCurve = buildFunctionPathY(pDy, AREA_DY.xRight, -0.2, 3.25, 48);
  const dyLeftCurve = buildFunctionPathY(pDy, AREA_DY.xLeft, -0.2, 3.15, 64);

  return (
    <figure className="border border-[#E2E1DC] bg-white rounded-md overflow-hidden">
      {/* Header & Interactive Slice Scrubber */}
      <div className="px-4 py-3 border-b border-[#ECECE7] bg-[#F7F7F4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#141413]">
            Ilustrasi Geometris · Orientasi Irisan Vertikal vs Horizontal
          </p>
          <p className="text-[11.5px] text-[#575652] mt-0.5">
            Geser posisi irisan untuk memastikan batas kurva atas/bawah (atau kanan/kiri) tidak berubah sepanjang interval.
          </p>
        </div>
        <label className="flex items-center gap-2.5 shrink-0">
          <span className="text-[11.5px] font-mono text-[#575652] tabular-nums whitespace-nowrap">
            Geser irisan
          </span>
          <input
            type="range"
            min={0.18}
            max={0.82}
            step={0.01}
            value={t}
            onChange={(e) => setT(Number(e.target.value))}
            aria-label="Geser posisi irisan luas daerah"
            className="w-28 accent-[#141413] cursor-pointer"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ECECE7]">
        {/* PANEL 1: Irisan Vertikal (dx) */}
        <div className="p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-[#141413]">01. Irisan Vertikal (dx)</span>
              <span className="text-[11px] font-mono text-[#6B6A64] tabular-nums">
                x = {x0.toFixed(2)} · tinggi = {hDx.toFixed(2)}
              </span>
            </div>

            <svg
              viewBox="0 0 290 194"
              className="w-full h-auto block"
              role="img"
              aria-label="Grafik eksak irisan vertikal dx antara y = 2x dan y = x kuadrat pada interval 0 sampai 2"
            >
              <defs>
                <pattern
                  id={`hatch-dx-${uid}`}
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <line x1="0" y1="0" x2="0" y2="6" stroke="#141413" strokeWidth="1" strokeOpacity="0.16" />
                </pattern>
                <marker
                  id={`arr-dx-${uid}`}
                  viewBox="0 0 8 8"
                  refX="6"
                  refY="4"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1 L 7 4 L 1 7 z" fill="#8A8982" />
                </marker>
                <marker
                  id={`dim-dx-${uid}`}
                  viewBox="0 0 8 8"
                  refX="6"
                  refY="4"
                  markerWidth="4.5"
                  markerHeight="4.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#141413" />
                </marker>
              </defs>

              {/* Coordinate axes */}
              <line
                x1={fmt(pDx.px(-0.25))}
                y1={fmt(pDx.py(0))}
                x2={fmt(pDx.px(2.45))}
                y2={fmt(pDx.py(0))}
                stroke="#8A8982"
                strokeWidth="1"
                markerEnd={`url(#arr-dx-${uid})`}
              />
              <line
                x1={fmt(pDx.px(0))}
                y1={fmt(pDx.py(-0.45))}
                x2={fmt(pDx.px(0))}
                y2={fmt(pDx.py(4.5))}
                stroke="#8A8982"
                strokeWidth="1"
                markerEnd={`url(#arr-dx-${uid})`}
              />
              <text x={fmt(pDx.px(2.48))} y={fmt(pDx.py(0) + 3.5)} fontSize="10.5" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">
                x
              </text>
              <text x={fmt(pDx.px(0) - 12)} y={fmt(pDx.py(4.45))} fontSize="10.5" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">
                y
              </text>

              {/* Shaded enclosed region */}
              <path d={dxRegion} fill="#141413" fillOpacity="0.06" />

              {/* Drop line at b = 2 */}
              <line
                x1={fmt(pDx.px(2))}
                y1={fmt(pDx.py(4))}
                x2={fmt(pDx.px(2))}
                y2={fmt(pDx.py(0))}
                stroke="#A8A69F"
                strokeWidth="1"
                strokeDasharray="2.5 2.5"
              />
              <text x={fmt(pDx.px(0) - 2)} y={fmt(pDx.py(0) + 14)} textAnchor="middle" fontSize="9.5" fill="#575652" fontFamily="IBM Plex Mono, monospace" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3">
                a=0
              </text>
              <text x={fmt(pDx.px(2) - 9)} y={fmt(pDx.py(0) + 12)} fontSize="9.5" fill="#575652" fontFamily="IBM Plex Mono, monospace">
                b=2
              </text>

              {/* Curves */}
              <path d={dxTopCurve} fill="none" stroke="#141413" strokeWidth="1.7" />
              <path d={dxBotCurve} fill="none" stroke="#575652" strokeWidth="1.5" strokeDasharray="4 2.5" />

              {/* Representative vertical slice (exact top/bottom touch) */}
              <rect
                x={fmt(pDx.px(xSliceL))}
                y={fmt(pDx.py(yTopVal))}
                width={fmt(pDx.dxPx(dxWidth))}
                height={fmt(pDx.dyPx(hDx))}
                fill={`url(#hatch-dx-${uid})`}
                stroke="#141413"
                strokeWidth="1.3"
              />
              {/* Slice drop line & dx width callout */}
              <line
                x1={fmt(pDx.px(x0))}
                y1={fmt(pDx.py(yBotVal))}
                x2={fmt(pDx.px(x0))}
                y2={fmt(pDx.py(0))}
                stroke="#8A8982"
                strokeWidth="0.9"
                strokeDasharray="2 2"
              />
              <text
                x={fmt(pDx.px(x0))}
                y={fmt(pDx.py(0) + 13)}
                textAnchor="middle"
                fontSize="10"
                fill="#141413"
                fontStyle="italic"
                fontFamily="Georgia, serif"
              >
                dx
              </text>

              {/* Height arrow along right side of slice */}
              <line
                x1={fmt(pDx.px(xSliceR) + 7)}
                y1={fmt(pDx.py(yTopVal) + 2)}
                x2={fmt(pDx.px(xSliceR) + 7)}
                y2={fmt(pDx.py(yBotVal) - 2)}
                stroke="#141413"
                strokeWidth="0.9"
                markerStart={`url(#dim-dx-${uid})`}
                markerEnd={`url(#dim-dx-${uid})`}
              />

              {/* Exact intersection dots */}
              {AREA_DX.intersections.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={fmt(pDx.px(pt.x))}
                  cy={fmt(pDx.py(pt.y))}
                  r="3"
                  fill="#141413"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
              ))}

              {/* Clean typographic curve labels (no raw underscores) */}
              <text x={fmt(pDx.px(0.58))} y={fmt(pDx.py(2.85))} fontSize="10" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
                y<tspan dy="3" fontSize="7.5" fontStyle="normal">atas</tspan>
                <tspan dy="-3" fontStyle="normal"> = 2</tspan>x
              </text>
              <text x={fmt(pDx.px(1.52))} y={fmt(pDx.py(1.15))} fontSize="10" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">
                y<tspan dy="3" fontSize="7.5" fontStyle="normal">bawah</tspan>
                <tspan dy="-3" fontStyle="normal"> = </tspan>x<tspan dy="-3" fontSize="7.5" fontStyle="normal">2</tspan>
              </text>
              <text x={fmt(pDx.px(2.07))} y={fmt(pDx.py(4.02))} fontSize="9" fill="#575652" fontFamily="IBM Plex Mono, monospace">
                (2, 4)
              </text>
            </svg>
          </div>

          <div className="pt-2.5 border-t border-[#EFEFEA] space-y-1">
            <div className="text-[12.5px] text-[#141413]">
              <MathTex math="L = \int_a^b \left(y_{\text{atas}} - y_{\text{bawah}}\right)\,dx" />
            </div>
            <p className="text-[11.5px] text-[#575652] leading-snug">
              <RichMathText text="Sepanjang $[0, 2]$, atap irisan selalu garis dan alasnya selalu parabola — cukup 1 integral." />
            </p>
          </div>
        </div>

        {/* PANEL 2: Irisan Horizontal (dy) */}
        <div className="p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-[#141413]">02. Irisan Horizontal (dy)</span>
              <span className="text-[11px] font-mono text-[#6B6A64] tabular-nums">
                y = {y0.toFixed(2)} · lebar = {wDy.toFixed(2)}
              </span>
            </div>

            <svg
              viewBox="0 0 290 194"
              className="w-full h-auto block"
              role="img"
              aria-label="Grafik eksak irisan horizontal dy antara x kanan = y + 1 dan x kiri = (y - 1) kuadrat pada interval y 0 sampai 3"
            >
              <defs>
                <pattern
                  id={`hatch-dy-${uid}`}
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <line x1="0" y1="0" x2="0" y2="6" stroke="#141413" strokeWidth="1" strokeOpacity="0.16" />
                </pattern>
                <marker
                  id={`arr-dy-${uid}`}
                  viewBox="0 0 8 8"
                  refX="6"
                  refY="4"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1 L 7 4 L 1 7 z" fill="#8A8982" />
                </marker>
                <marker
                  id={`dim-dy-${uid}`}
                  viewBox="0 0 8 8"
                  refX="6"
                  refY="4"
                  markerWidth="4.5"
                  markerHeight="4.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#141413" />
                </marker>
              </defs>

              {/* Coordinate axes */}
              <line
                x1={fmt(pDy.px(-0.4))}
                y1={fmt(pDy.py(0))}
                x2={fmt(pDy.px(4.7))}
                y2={fmt(pDy.py(0))}
                stroke="#8A8982"
                strokeWidth="1"
                markerEnd={`url(#arr-dy-${uid})`}
              />
              <line
                x1={fmt(pDy.px(0))}
                y1={fmt(pDy.py(-0.35))}
                x2={fmt(pDy.px(0))}
                y2={fmt(pDy.py(3.45))}
                stroke="#8A8982"
                strokeWidth="1"
                markerEnd={`url(#arr-dy-${uid})`}
              />
              <text x={fmt(pDy.px(4.73))} y={fmt(pDy.py(0) + 3.5)} fontSize="10.5" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">
                x
              </text>
              <text x={fmt(pDy.px(0) - 12)} y={fmt(pDy.py(3.4))} fontSize="10.5" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">
                y
              </text>

              {/* Shaded enclosed region */}
              <path d={dyRegion} fill="#141413" fillOpacity="0.06" />

              {/* Horizontal limit line at d = 3 */}
              <line
                x1={fmt(pDy.px(0))}
                y1={fmt(pDy.py(3))}
                x2={fmt(pDy.px(4))}
                y2={fmt(pDy.py(3))}
                stroke="#A8A69F"
                strokeWidth="1"
                strokeDasharray="2.5 2.5"
              />
              <text x={fmt(pDy.px(0) - 24)} y={fmt(pDy.py(0) + 3)} fontSize="9.5" fill="#575652" fontFamily="IBM Plex Mono, monospace">
                c=0
              </text>
              <text x={fmt(pDy.px(0) - 24)} y={fmt(pDy.py(3) + 3)} fontSize="9.5" fill="#575652" fontFamily="IBM Plex Mono, monospace">
                d=3
              </text>

              {/* Curves */}
              <path d={dyRightCurve} fill="none" stroke="#141413" strokeWidth="1.7" />
              <path d={dyLeftCurve} fill="none" stroke="#575652" strokeWidth="1.5" strokeDasharray="4 2.5" />

              {/* Representative horizontal slice (exact left/right touch) */}
              <rect
                x={fmt(pDy.px(xLeftVal))}
                y={fmt(pDy.py(ySliceTop))}
                width={fmt(pDy.dxPx(wDy))}
                height={fmt(pDy.dyPx(dyHeight))}
                fill={`url(#hatch-dy-${uid})`}
                stroke="#141413"
                strokeWidth="1.3"
              />
              {/* Drop line to y-axis for dy */}
              <line
                x1={fmt(pDy.px(0))}
                y1={fmt(pDy.py(y0))}
                x2={fmt(pDy.px(xLeftVal))}
                y2={fmt(pDy.py(y0))}
                stroke="#8A8982"
                strokeWidth="0.9"
                strokeDasharray="2 2"
              />
              <text
                x={fmt(pDy.px(0) - 18)}
                y={fmt(pDy.py(y0) + 3.5)}
                fontSize="10"
                fill="#141413"
                fontStyle="italic"
                fontFamily="Georgia, serif"
              >
                dy
              </text>

              {/* Width dimension arrow right above slice */}
              <line
                x1={fmt(pDy.px(xLeftVal) + 2)}
                y1={fmt(pDy.py(ySliceTop) - 6)}
                x2={fmt(pDy.px(xRightVal) - 2)}
                y2={fmt(pDy.py(ySliceTop) - 6)}
                stroke="#141413"
                strokeWidth="0.9"
                markerStart={`url(#dim-dy-${uid})`}
                markerEnd={`url(#dim-dy-${uid})`}
              />

              {/* Exact intersection dots */}
              {AREA_DY.intersections.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={fmt(pDy.px(pt.x))}
                  cy={fmt(pDy.py(pt.y))}
                  r="3"
                  fill="#141413"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
              ))}

              {/* Clean typographic curve labels */}
              <text x={fmt(pDy.px(0.25))} y={fmt(pDy.py(2.45))} fontSize="9.5" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">
                x<tspan dy="3" fontSize="7" fontStyle="normal">kiri</tspan>
                <tspan dy="-3" fontStyle="normal"> = (</tspan>y<tspan fontStyle="normal">−1)</tspan>
                <tspan dy="-3" fontSize="7" fontStyle="normal">2</tspan>
              </text>
              <text x={fmt(pDy.px(2.68))} y={fmt(pDy.py(0.72))} fontSize="9.5" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
                x<tspan dy="3" fontSize="7" fontStyle="normal">kanan</tspan>
                <tspan dy="-3" fontStyle="normal"> = </tspan>y<tspan fontStyle="normal">+1</tspan>
              </text>
              <text x={fmt(pDy.px(3.32))} y={fmt(pDy.py(3.16))} fontSize="9" fill="#575652" fontFamily="IBM Plex Mono, monospace">
                (4, 3)
              </text>
            </svg>
          </div>

          <div className="pt-2.5 border-t border-[#EFEFEA] space-y-1">
            <div className="text-[12.5px] text-[#141413]">
              <MathTex math="L = \int_c^d \left(x_{\text{kanan}} - x_{\text{kiri}}\right)\,dy" />
            </div>
            <p className="text-[11.5px] text-[#575652] leading-snug">
              <RichMathText text="Memakai $dx$ di area $x \in [0, 1]$ harus memecah 2 integral; memakai $dy$ cukup 1 integral lurus!" />
            </p>
          </div>
        </div>
      </div>

      <figcaption className="px-4 py-2.5 border-t border-[#ECECE7] bg-[#FBFBF9] text-[11.5px] text-[#6B6A64]">
        Fig. 4.1 — Pilih orientasi irisan yang membuat kurva batas tetap konsisten dari awal sampai akhir interval tanpa perlu memecah integral.
      </figcaption>
    </figure>
  );
}
