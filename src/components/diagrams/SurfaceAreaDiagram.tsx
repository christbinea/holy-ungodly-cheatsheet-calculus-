import { useId, useState } from 'react';
import { motion } from 'motion/react';
import {
  SURFACE_AREA,
  buildFunctionPathX,
  buildHorizontalEllipseHalf,
  buildHorizontalFrustumFrontBand,
  buildVerticalEllipseHalf,
  buildVerticalFrustumFrontBand,
  createPlotter,
  fmt,
} from '../../utils/diagramGeometry';
import { SPRING_TACTILE } from '../../utils/motion';
import { MathTex } from '../MathTex';
import { RichMathText } from '../RichMathText';

type AxisMode = 'x-axis' | 'y-axis';

export function SurfaceAreaDiagram() {
  const uid = useId().replace(/:/g, '');
  const [axisMode, setAxisMode] = useState<AxisMode>('x-axis');
  const [x0, setX0] = useState(2.35);

  const dx = 0.28;
  const xL = x0 - dx / 2;
  const xR = x0 + dx / 2;
  const y0 = SURFACE_AREA.f(x0);
  const yL = SURFACE_AREA.f(xL);
  const yR = SURFACE_AREA.f(xR);
  const dsPerDx = SURFACE_AREA.dsPerDx(x0);
  const rVal = axisMode === 'x-axis' ? SURFACE_AREA.radiusXAxis(x0) : SURFACE_AREA.radiusYAxis(x0);

  // Plotter for X-axis rotation (symmetric y in [-2.35, 2.35], x in [0, 4.5])
  const pxAxis = createPlotter(
    { xMin: -0.25, xMax: 4.6, yMin: -2.45, yMax: 2.45 },
    { left: 22, top: 14, width: 256, height: 162 }
  );

  // Plotter for Y-axis rotation (symmetric x in [-4.45, 4.45], y in [-0.2, 2.5])
  const pyAxis = createPlotter(
    { xMin: -4.45, xMax: 4.45, yMin: -0.25, yMax: 2.5 },
    { left: 16, top: 14, width: 268, height: 162 }
  );

  return (
    <figure className="border border-[#E2E1DC] bg-white rounded-md overflow-hidden">
      {/* Header + Axis Switcher + Scrubber */}
      <div className="px-4 py-3 border-b border-[#ECECE7] bg-[#F7F7F4] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#141413]">
            Ilustrasi Geometris · Pita Frustum 3D &amp; Perbedaan Jari-Jari Sumbu-x vs Sumbu-y
          </p>
          <p className="text-[11.5px] text-[#575652] mt-0.5">
            Elemen luas kulit luar adalah pita miring selebar <span className="font-serif italic text-[#141413]">ds</span> (bukan <span className="font-serif italic text-[#141413]">dx</span>), dikali keliling putaran <span className="font-serif italic text-[#141413]">2πr</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Pilih sumbu putar luas permukaan"
            className="flex items-center gap-1 p-0.5 bg-[#EAEAE4] rounded-md"
          >
            {(
              [
                { key: 'x-axis', label: 'Putar Sumbu-x (r = f(x))' },
                { key: 'y-axis', label: 'Putar Sumbu-y (r = x)' },
              ] as const
            ).map((opt) => {
              const active = axisMode === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setAxisMode(opt.key)}
                  className={`relative px-2.5 py-1 text-[11.5px] font-medium rounded-[4px] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A] ${
                    active ? 'text-[#141413]' : 'text-[#575652] hover:text-[#141413]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`surf-tab-${uid}`}
                      transition={SPRING_TACTILE}
                      className="absolute inset-0 bg-white rounded-[4px] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <label className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-mono text-[#575652] tabular-nums whitespace-nowrap">
              x = {x0.toFixed(2)}
            </span>
            <input
              type="range"
              min={1.3}
              max={3.6}
              step={0.05}
              value={x0}
              onChange={(e) => setX0(Number(e.target.value))}
              aria-label="Geser posisi pita frustum luas permukaan"
              className="w-24 accent-[#141413] cursor-pointer"
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#ECECE7]">
        {/* LEFT PANEL (7 cols): 3D Revolved Shell + Frustum Band */}
        <div className="md:col-span-7 p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-[#141413]">
                {axisMode === 'x-axis'
                  ? '01. Kulit Putar Sumbu-x · y = √x pada [1, 4]'
                  : '01. Kulit Putar Sumbu-y · y = √x pada [1, 4]'}
              </span>
              <span className="text-[11px] font-mono text-[#6B6A64] tabular-nums">
                r = {rVal.toFixed(2)}
              </span>
            </div>

            {axisMode === 'x-axis' ? (
              <svg
                viewBox="0 0 300 190"
                className="w-full h-auto block"
                role="img"
                aria-label="Ilustrasi 3D luas permukaan kurva y sama dengan akar x diputar terhadap sumbu x dengan pita frustum berjari-jari r sama dengan f(x) dan lebar miring ds"
              >
                <defs>
                  <pattern id={`hsx-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.22" />
                  </pattern>
                  <marker id={`asx-${uid}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
                    <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#141413" />
                  </marker>
                </defs>

                {/* Axis of revolution (x-axis) */}
                <line x1={fmt(pxAxis.px(-0.15))} y1={fmt(pxAxis.py(0))} x2={fmt(pxAxis.px(4.45))} y2={fmt(pxAxis.py(0))} stroke="#141413" strokeWidth="1.15" strokeDasharray="4 2.5" />
                <line x1={fmt(pxAxis.px(0))} y1={fmt(pxAxis.py(-2.25))} x2={fmt(pxAxis.px(0))} y2={fmt(pxAxis.py(2.3))} stroke="#A8A69F" strokeWidth="0.9" />
                <path
                  d={`M ${fmt(pxAxis.px(4.36))} ${fmt(pxAxis.py(0) - 9)} A 4 9 0 1 1 ${fmt(pxAxis.px(4.36))} ${fmt(pxAxis.py(0) + 9)}`}
                  fill="none"
                  stroke="#141413"
                  strokeWidth="1"
                  markerEnd={`url(#asx-${uid})`}
                />

                {/* Hollow 3D Surface Silhouette from x=1 to x=4 */}
                <path d={buildFunctionPathX(pxAxis, SURFACE_AREA.f, 1, 4, 48)} fill="none" stroke="#141413" strokeWidth="1.6" />
                <path d={buildFunctionPathX(pxAxis, (x) => -SURFACE_AREA.f(x), 1, 4, 48)} fill="none" stroke="#8A8982" strokeWidth="1.2" />

                {/* Left & Right open rim ellipses at x=1 (r=1) and x=4 (r=2) */}
                <path d={buildVerticalEllipseHalf(pxAxis.px(1), pxAxis.py(0), pxAxis.dyPx(1) * 0.28, pxAxis.dyPx(1), 'back')} fill="none" stroke="#B5B4AD" strokeWidth="0.95" strokeDasharray="3 2" />
                <path d={buildVerticalEllipseHalf(pxAxis.px(1), pxAxis.py(0), pxAxis.dyPx(1) * 0.28, pxAxis.dyPx(1), 'front')} fill="none" stroke="#8A8982" strokeWidth="1.15" />
                <path d={buildVerticalEllipseHalf(pxAxis.px(4), pxAxis.py(0), pxAxis.dyPx(2) * 0.28, pxAxis.dyPx(2), 'back')} fill="none" stroke="#B5B4AD" strokeWidth="0.95" strokeDasharray="3 2" />
                <path d={buildVerticalEllipseHalf(pxAxis.px(4), pxAxis.py(0), pxAxis.dyPx(2) * 0.28, pxAxis.dyPx(2), 'front')} fill="none" stroke="#8A8982" strokeWidth="1.2" />

                {/* Highlighted Frustum Band at x0 (width along slanted curve = ds!) */}
                <path
                  d={buildVerticalEllipseHalf(pxAxis.px(xL), pxAxis.py(0), pxAxis.dyPx(yL) * 0.28, pxAxis.dyPx(yL), 'back')}
                  fill="none"
                  stroke="#6B6A64"
                  strokeWidth="0.95"
                  strokeDasharray="2.5 2"
                />
                <path
                  d={buildHorizontalFrustumFrontBand(pxAxis.px(xL), pxAxis.px(xR), pxAxis.py(0), pxAxis.dyPx(yL), pxAxis.dyPx(yR), 0.28)}
                  fill="#E4E3DD"
                  fillOpacity="0.88"
                  stroke="#141413"
                  strokeWidth="1.35"
                />
                <path
                  d={buildHorizontalFrustumFrontBand(pxAxis.px(xL), pxAxis.px(xR), pxAxis.py(0), pxAxis.dyPx(yL), pxAxis.dyPx(yR), 0.28)}
                  fill={`url(#hsx-${uid})`}
                />
                {/* Emphasized slanted top edge = ds */}
                <line
                  x1={fmt(pxAxis.px(xL))}
                  y1={fmt(pxAxis.py(yL))}
                  x2={fmt(pxAxis.px(xR))}
                  y2={fmt(pxAxis.py(yR))}
                  stroke="#141413"
                  strokeWidth="2.5"
                />
                <text x={fmt(pxAxis.px(x0))} y={fmt(pxAxis.py(y0) - 9)} textAnchor="middle" fontSize="10.5" fill="#141413" fontStyle="italic" fontWeight="700" fontFamily="Georgia, serif">
                  ds
                </text>

                {/* Vertical radius r = f(x) from x-axis to curve */}
                <line
                  x1={fmt(pxAxis.px(x0))}
                  y1={fmt(pxAxis.py(0) - 1.5)}
                  x2={fmt(pxAxis.px(x0))}
                  y2={fmt(pxAxis.py(y0) + 1.5)}
                  stroke="#141413"
                  strokeWidth="1.1"
                  markerStart={`url(#asx-${uid})`}
                  markerEnd={`url(#asx-${uid})`}
                />
                <text x={fmt(pxAxis.px(x0) - 26)} y={fmt(pxAxis.py(y0 * 0.45) + 3)} fontSize="10" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3.5">
                  r = y
                </text>

                {/* Endpoint x ticks */}
                <text x={fmt(pxAxis.px(1) - 8)} y={fmt(pxAxis.py(-1) + 13)} fontSize="9" fill="#575652" fontFamily="IBM Plex Mono, monospace">a=1</text>
                <text x={fmt(pxAxis.px(4) - 8)} y={fmt(pxAxis.py(-2) + 13)} fontSize="9" fill="#575652" fontFamily="IBM Plex Mono, monospace">b=4</text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 300 190"
                className="w-full h-auto block"
                role="img"
                aria-label="Ilustrasi 3D luas permukaan kurva y sama dengan akar x diputar terhadap sumbu y dengan pita frustum berjari-jari horizontal r sama dengan x dan lebar miring ds"
              >
                <defs>
                  <pattern id={`hsy-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.22" />
                  </pattern>
                  <marker id={`asy-${uid}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
                    <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#141413" />
                  </marker>
                </defs>

                {/* Horizontal x-axis & Vertical Axis of Revolution (y-axis) */}
                <line x1={fmt(pyAxis.px(-4.3))} y1={fmt(pyAxis.py(0))} x2={fmt(pyAxis.px(4.3))} y2={fmt(pyAxis.py(0))} stroke="#A8A69F" strokeWidth="0.9" />
                <line x1={fmt(pyAxis.px(0))} y1={fmt(pyAxis.py(-0.18))} x2={fmt(pyAxis.px(0))} y2={fmt(pyAxis.py(2.42))} stroke="#141413" strokeWidth="1.15" strokeDasharray="4 2.5" />
                <path
                  d={`M ${fmt(pyAxis.px(0) - 10)} ${fmt(pyAxis.py(2.3))} A 10 3.5 0 1 0 ${fmt(pyAxis.px(0) + 10)} ${fmt(pyAxis.py(2.3))}`}
                  fill="none"
                  stroke="#141413"
                  strokeWidth="1"
                  markerEnd={`url(#asy-${uid})`}
                />

                {/* Full bowl shell silhouette: right y = sqrt(x) on [1,4] & mirrored left on [-4,-1] */}
                <path d={buildFunctionPathX(pyAxis, SURFACE_AREA.f, 1, 4, 48)} fill="none" stroke="#141413" strokeWidth="1.6" />
                <path d={buildFunctionPathX(pyAxis, (x) => SURFACE_AREA.f(-x), -4, -1, 48)} fill="none" stroke="#8A8982" strokeWidth="1.2" />

                {/* Top (r=4, y=2) and Bottom (r=1, y=1) open ellipses */}
                <ellipse cx={fmt(pyAxis.px(0))} cy={fmt(pyAxis.py(2))} rx={fmt(pyAxis.dxPx(4))} ry={fmt(pyAxis.dxPx(4) * 0.16)} fill="none" stroke="#8A8982" strokeWidth="1.1" />
                <ellipse cx={fmt(pyAxis.px(0))} cy={fmt(pyAxis.py(1))} rx={fmt(pyAxis.dxPx(1))} ry={fmt(pyAxis.dxPx(1) * 0.22)} fill="none" stroke="#B5B4AD" strokeWidth="1" strokeDasharray="3 2" />

                {/* Highlighted Horizontal Frustum Ring around y-axis */}
                <path
                  d={buildHorizontalEllipseHalf(pyAxis.px(0), pyAxis.py(yR), pyAxis.dxPx(xR), pyAxis.dxPx(xR) * 0.16, 'back')}
                  fill="none"
                  stroke="#6B6A64"
                  strokeWidth="0.95"
                  strokeDasharray="2.5 2"
                />
                <path
                  d={buildVerticalFrustumFrontBand(pyAxis.px(0), pyAxis.py(yR), pyAxis.py(yL), pyAxis.dxPx(xR), pyAxis.dxPx(xL), 0.16)}
                  fill="#E4E3DD"
                  fillOpacity="0.88"
                  stroke="#141413"
                  strokeWidth="1.35"
                />
                <path
                  d={buildVerticalFrustumFrontBand(pyAxis.px(0), pyAxis.py(yR), pyAxis.py(yL), pyAxis.dxPx(xR), pyAxis.dxPx(xL), 0.16)}
                  fill={`url(#hsy-${uid})`}
                />
                {/* Emphasized slanted edge ds on right wall */}
                <line
                  x1={fmt(pyAxis.px(xL))}
                  y1={fmt(pyAxis.py(yL))}
                  x2={fmt(pyAxis.px(xR))}
                  y2={fmt(pyAxis.py(yR))}
                  stroke="#141413"
                  strokeWidth="2.5"
                />
                <text x={fmt(pyAxis.px(xR) + 9)} y={fmt(pyAxis.py(y0) + 2)} fontSize="10.5" fill="#141413" fontStyle="italic" fontWeight="700" fontFamily="Georgia, serif">
                  ds
                </text>

                {/* Horizontal radius r = x from y-axis to curve */}
                <line
                  x1={fmt(pyAxis.px(0) + 2)}
                  y1={fmt(pyAxis.py(y0))}
                  x2={fmt(pyAxis.px(x0) - 2)}
                  y2={fmt(pyAxis.py(y0))}
                  stroke="#141413"
                  strokeWidth="1.15"
                  markerStart={`url(#asy-${uid})`}
                  markerEnd={`url(#asy-${uid})`}
                />
                <text x={fmt(pyAxis.px(x0 / 2))} y={fmt(pyAxis.py(y0) - 6)} textAnchor="middle" fontSize="10" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
                  r = x
                </text>
              </svg>
            )}
          </div>

          <div className="pt-2.5 border-t border-[#EFEFEA] text-[12.5px] text-[#141413] overflow-x-auto math-scroll">
            <MathTex
              math={
                axisMode === 'x-axis'
                  ? 'S = 2\\pi \\int_1^4 \\underbrace{f(x)}_{r}\\underbrace{\\sqrt{1 + [f\'(x)]^2}\\,dx}_{ds}'
                  : 'S = 2\\pi \\int_1^4 \\underbrace{x}_{r}\\underbrace{\\sqrt{1 + [f\'(x)]^2}\\,dx}_{ds}'
              }
            />
          </div>
        </div>

        {/* RIGHT PANEL (5 cols): Unrolled Frustum Ribbon (2*pi*r x ds) */}
        <div className="md:col-span-5 p-4 flex flex-col justify-between gap-3 bg-[#FBFBF9]">
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-[#141413]">02. Pita Dibentangkan</span>
              <span className="text-[11px] font-mono text-[#6B6A64] tabular-nums">
                dS = 2πr · ds
              </span>
            </div>

            <svg
              viewBox="0 0 220 156"
              className="w-full h-auto block"
              role="img"
              aria-label="Pita frustum dibentangkan menjadi lembaran panjang keliling 2 pi r dan lebar miring ds"
            >
              <defs>
                <pattern id={`hsu-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.18" />
                </pattern>
                <marker id={`asu-${uid}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
                  <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#141413" />
                </marker>
              </defs>

              {/* Unrolled ribbon trapezoid/strip */}
              <polygon points="22,42 184,42 190,66 16,66" fill="#FFFFFF" stroke="#141413" strokeWidth="1.35" strokeLinejoin="round" />
              <polygon points="22,42 184,42 190,66 16,66" fill={`url(#hsu-${uid})`} />

              {/* Length arrow = 2 pi r */}
              <line x1="22" y1="28" x2="184" y2="28" stroke="#141413" strokeWidth="1" markerStart={`url(#asu-${uid})`} markerEnd={`url(#asu-${uid})`} />
              <text x="103" y="21" textAnchor="middle" fontSize="10.5" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
                keliling = 2πr
              </text>

              {/* Slanted width arrow = ds */}
              <line x1="198" y1="42" x2="204" y2="66" stroke="#141413" strokeWidth="1.2" markerStart={`url(#asu-${uid})`} markerEnd={`url(#asu-${uid})`} />
              <text x="208" y="57" fontSize="10.5" fill="#141413" fontStyle="italic" fontWeight="700" fontFamily="Georgia, serif">
                ds
              </text>

              {/* Contrast box: Why ds (not dx) */}
              <line x1="16" y1="88" x2="204" y2="88" stroke="#E5E5E0" strokeWidth="1" />
              <text x="16" y="104" fontSize="9" fill="#141413" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                Kenapa pakai ds, bukan dx?
              </text>
              {/* Small right triangle contrasting ds vs dx */}
              <polygon points="22,138 72,138 72,116" fill="#EFEFEA" stroke="#141413" strokeWidth="1.1" />
              <line x1="22" y1="138" x2="72" y2="116" stroke="#141413" strokeWidth="2" />
              <text x="47" y="149" textAnchor="middle" fontSize="8.5" fill="#76756F" fontStyle="italic" fontFamily="Georgia, serif">dx (terlalu pendek)</text>
              <text x="41" y="123" fontSize="9.5" fill="#141413" fontStyle="italic" fontWeight="700" fontFamily="Georgia, serif">ds</text>

              <text x="86" y="123" fontSize="8.5" fill="#575652" fontFamily="Plus Jakarta Sans, sans-serif">
                Dinding miring mengikuti
              </text>
              <text x="86" y="135" fontSize="8.5" fill="#575652" fontFamily="Plus Jakarta Sans, sans-serif">
                kelengkungan kurva (ds ≥ dx).
              </text>
            </svg>
          </div>

          <div className="pt-2.5 border-t border-[#EFEFEA] space-y-1 text-[11.5px] text-[#575652]">
            <p className="font-mono text-[11px] text-[#141413] tabular-nums">
              r = {rVal.toFixed(2)} · ds/dx = {dsPerDx.toFixed(2)} · dS = {(2 * rVal * dsPerDx).toFixed(2)}π dx
            </p>
            <p className="leading-snug">
              <RichMathText text="Bandingkan: $r = y$ jika putar sumbu-$x$, tetapi $r = x$ jika putar sumbu-$y$." />
            </p>
          </div>
        </div>
      </div>

      <figcaption className="px-4 py-2.5 border-t border-[#ECECE7] bg-[#F7F7F4] text-[11.5px] text-[#6B6A64]">
        <RichMathText text="Fig. 4.4 — Rumus universal luas permukaan putar adalah $S = 2\pi \int r\,ds$: cukup ganti jari-jari $r$ sesuai jarak tegak lurus kurva ke sumbu putarnya." />
      </figcaption>
    </figure>
  );
}
