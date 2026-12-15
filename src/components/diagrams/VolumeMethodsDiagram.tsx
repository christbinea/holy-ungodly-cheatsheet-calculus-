import { useId, useState } from 'react';
import { motion } from 'motion/react';
import {
  VOLUME_CROSS_SECTION,
  VOLUME_DISK,
  VOLUME_SHELL,
  VOLUME_WASHER,
  buildFunctionPathX,
  buildHorizontalEllipseHalf,
  buildHorizontalFrustumFrontBand,
  buildRegionPathX,
  buildVerticalEllipseHalf,
  buildVerticalFrustumFrontBand,
  createPlotter,
  fmt,
} from '../../utils/diagramGeometry';
import { SPRING_TACTILE } from '../../utils/motion';
import { MathTex } from '../MathTex';
import { RichMathText } from '../RichMathText';

type VolumeMethodKey = 'disk' | 'washer' | 'shell' | 'cross-section';

const METHOD_TABS: { key: VolumeMethodKey; label: string }[] = [
  { key: 'disk', label: 'Cakram (Disk)' },
  { key: 'washer', label: 'Cincin (Washer)' },
  { key: 'shell', label: 'Kulit Tabung (Shell)' },
  { key: 'cross-section', label: 'Penampang' },
];

export function VolumeMethodsDiagram() {
  const uid = useId().replace(/:/g, '');
  const [activeMethod, setActiveMethod] = useState<VolumeMethodKey>('disk');
  // Normalized scrubber t in [0.18, 0.84] for interactive 2D <-> 3D inspector
  const [t, setT] = useState(0.55);

  return (
    <figure className="border border-[#E2E1DC] bg-white rounded-md overflow-hidden">
      {/* SECTION A: Always-Visible 3-Way Side-by-Side Comparison Plate (Disk vs Washer vs Shell) */}
      <div className="px-4 py-3 border-b border-[#ECECE7] bg-[#F7F7F4]">
        <p className="text-xs font-semibold text-[#141413]">
          Perbandingan Langsung 3 Metode Benda Putar · Cakram vs Cincin vs Kulit Tabung
        </p>
        <p className="text-[11.5px] text-[#575652] mt-0.5">
          Bandingkan dua hal kunci: posisi irisan terhadap sumbu putar (<span className="font-mono text-[#141413]">⊥</span> vs <span className="font-mono text-[#141413]">∥</span>) dan ada/tidaknya lubang di tengah benda putar.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#ECECE7]">
        {/* CARD 01: DISK (CAKRAM) */}
        <ComparisonCard
          number="01"
          title="Cakram (Disk)"
          orientation="Irisan ⊥ sumbu · tanpa lubang"
          isSelected={activeMethod === 'disk'}
          onSelect={() => setActiveMethod('disk')}
          rows={[
            { label: 'Irisan vs sumbu', value: 'Tegak lurus (⊥)' },
            { label: 'Celah ke sumbu', value: 'Menempel (r = 0)' },
            { label: 'Elemen 3D', value: 'Koin pejal' },
          ]}
          formulaLatex="dV = \pi\,[R(x)]^2\,dx"
          note="Seluruh penampang terisi penuh dari sumbu putar sampai kurva."
        >
          <DiskMiniPlate uid={`${uid}-m1`} />
        </ComparisonCard>

        {/* CARD 02: WASHER (CINCIN) */}
        <ComparisonCard
          number="02"
          title="Cincin (Washer)"
          orientation="Irisan ⊥ sumbu · ada lubang"
          isSelected={activeMethod === 'washer'}
          onSelect={() => setActiveMethod('washer')}
          rows={[
            { label: 'Irisan vs sumbu', value: 'Tegak lurus (⊥)' },
            { label: 'Celah ke sumbu', value: 'Ada lubang (r > 0)' },
            { label: 'Elemen 3D', value: 'Cincin berlubang' },
          ]}
          formulaLatex="dV = \pi\left(R^2 - r^2\right)dx"
          note="Cakram besar πR² dikurangi lubang πr² — BUKAN π(R − r)²."
        >
          <WasherMiniPlate uid={`${uid}-m2`} />
        </ComparisonCard>

        {/* CARD 03: SHELL (KULIT TABUNG) */}
        <ComparisonCard
          number="03"
          title="Kulit Tabung (Shell)"
          orientation="Irisan ∥ sumbu · selubung"
          isSelected={activeMethod === 'shell'}
          onSelect={() => setActiveMethod('shell')}
          rows={[
            { label: 'Irisan vs sumbu', value: 'Sejajar (∥)' },
            { label: 'Jarak ke sumbu', value: 'Jari-jari r' },
            { label: 'Elemen 3D', value: 'Tabung → 2πr × h' },
          ]}
          formulaLatex="dV = 2\pi\,r(x)\,h(x)\,dx"
          note="Jika tabung tipis dibelah & dibentangkan, luasnya keliling 2πr × tinggi h."
        >
          <ShellMiniPlate uid={`${uid}-m3`} />
        </ComparisonCard>
      </div>

      {/* SECTION B: Interactive 2D <-> 3D Solid Inspector (All 4 cases incl. Cross-Section) */}
      <div className="border-t border-[#E2E1DC] bg-[#FBFBF9]">
        <div className="px-4 py-3 border-b border-[#ECECE7] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Inspeksi detail 2D ke 3D metode volume"
            className="flex flex-wrap items-center gap-1 p-0.5 bg-[#EAEAE4] rounded-md w-fit"
          >
            {METHOD_TABS.map((tab) => {
              const active = activeMethod === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveMethod(tab.key)}
                  className={`relative px-2.5 py-1.5 text-xs font-medium rounded-[4px] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A] ${
                    active ? 'text-[#141413]' : 'text-[#575652] hover:text-[#141413]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`vol-tab-${uid}`}
                      transition={SPRING_TACTILE}
                      className="absolute inset-0 bg-white rounded-[4px] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <label className="flex items-center gap-2.5 shrink-0">
            <span className="text-[11.5px] font-mono text-[#575652] tabular-nums whitespace-nowrap">
              Geser irisan x
            </span>
            <input
              type="range"
              min={0.18}
              max={0.82}
              step={0.01}
              value={t}
              onChange={(e) => setT(Number(e.target.value))}
              aria-label="Geser posisi irisan x pada inspektor 3D volume"
              className="w-32 accent-[#141413] cursor-pointer"
            />
          </label>
        </div>

        <div className="p-4">
          {activeMethod === 'disk' && <DiskInteractiveStage t={t} uid={`${uid}-id`} />}
          {activeMethod === 'washer' && <WasherInteractiveStage t={t} uid={`${uid}-iw`} />}
          {activeMethod === 'shell' && <ShellInteractiveStage t={t} uid={`${uid}-is`} />}
          {activeMethod === 'cross-section' && <CrossSectionInteractiveStage t={t} uid={`${uid}-ic`} />}
        </div>
      </div>

      <figcaption className="px-4 py-2.5 border-t border-[#ECECE7] bg-[#F7F7F4] text-[11.5px] text-[#6B6A64]">
        <RichMathText text="Fig. 4.2 — Aturan cepat: tentukan irisan yang paling mudah ($dx$ atau $dy$), lalu cek posisinya terhadap sumbu putar. Tegak lurus tanpa lubang = Cakram, tegak lurus berlubang = Cincin, sejajar = Kulit Tabung." />
      </figcaption>
    </figure>
  );
}

// ============================================================================
// Comparison Card Shell
// ============================================================================

interface ComparisonCardProps {
  number: string;
  title: string;
  orientation: string;
  isSelected: boolean;
  onSelect: () => void;
  rows: { label: string; value: string }[];
  formulaLatex: string;
  note: string;
  children: React.ReactNode;
}

function ComparisonCard({
  number,
  title,
  orientation,
  isSelected,
  onSelect,
  rows,
  formulaLatex,
  note,
  children,
}: ComparisonCardProps) {
  return (
    <div
      className={`p-3.5 flex flex-col justify-between gap-3 transition-colors ${
        isSelected ? 'bg-[#F8F8F5]' : 'bg-white'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#EFEFEA]">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-[11px] text-[#8A8982] tabular-nums">{number}</span>
              <h5 className="text-[13px] font-semibold text-[#141413]">{title}</h5>
            </div>
            <p className="text-[11px] text-[#6B6A64] mt-0.5">{orientation}</p>
          </div>
          <button
            type="button"
            onClick={onSelect}
            className={`text-[11px] font-medium px-2 py-1 rounded border transition-colors whitespace-nowrap cursor-pointer ${
              isSelected
                ? 'bg-[#141413] text-white border-[#141413]'
                : 'bg-white text-[#3F3E3A] border-[#D8D7D0] hover:border-[#141413]'
            }`}
          >
            {isSelected ? 'Aktif di 3D' : 'Lihat 3D'}
          </button>
        </div>

        {/* Exact 2D + 3D Mini Plate */}
        <div className="mt-2.5">{children}</div>
      </div>

      {/* Exact Formula + 3-Row Structural Diff */}
      <div className="space-y-2.5">
        <div className="px-2.5 py-2 rounded bg-[#F2F2ED] border border-[#E4E3DD] text-center text-[13px] text-[#141413]">
          <MathTex math={formulaLatex} />
        </div>

        <dl className="divide-y divide-[#F0EFEA] text-[11.5px]">
          {rows.map((r) => (
            <div key={r.label} className="py-1 flex items-baseline justify-between gap-2">
              <dt className="text-[#76756F] shrink-0">{r.label}</dt>
              <dd className="text-[#141413] font-medium text-right">{r.value}</dd>
            </div>
          ))}
        </dl>

        <p className="text-[11px] text-[#575652] leading-snug pt-1 border-t border-[#EFEFEA]">
          {note}
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// SECTION A MINI PLATES (All 3 visible side-by-side: 2D Slice + 3D Revolved Element)
// ============================================================================

function DiskMiniPlate({ uid }: { uid: string }) {
  const p = createPlotter(
    { xMin: -0.35, xMax: 4.5, yMin: -0.55, yMax: 2.35 },
    { left: 18, top: 8, width: 224, height: 96 }
  );
  const x0 = 2.25;
  const dx = 0.28;
  const R = VOLUME_DISK.R(x0);
  const region = buildRegionPathX(p, VOLUME_DISK.R, VOLUME_DISK.r, 0, 4, 48);
  const curve = buildFunctionPathX(p, VOLUME_DISK.R, 0, 4.15, 48);

  // 3D Solid Coin coordinates (lower half y: 126..226 with generous clearance below header)
  const cx = 104;
  const cy = 182;
  const coinRy = 29;
  const coinRx = 10.5;
  const thick = 16;

  return (
    <svg
      viewBox="0 0 260 226"
      className="w-full h-auto block"
      role="img"
      aria-label="Perbandingan Cakram (Disk): irisan tegak lurus menempel sumbu putar menghasilkan koin pejal tanpa lubang"
    >
      <defs>
        <pattern id={`h-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.22" />
        </pattern>
        <marker id={`m-${uid}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#141413" />
        </marker>
      </defs>

      {/* Top label */}
      <text x="6" y="12" fontSize="8.5" fill="#76756F" fontFamily="IBM Plex Mono, monospace">
        2D · IRISAN ⊥ SUMBU
      </text>

      {/* Axis of revolution (y = 0) */}
      <line x1={fmt(p.px(-0.25))} y1={fmt(p.py(0))} x2={fmt(p.px(4.35))} y2={fmt(p.py(0))} stroke="#141413" strokeWidth="1.2" strokeDasharray="4 2.5" />
      <line x1={fmt(p.px(0))} y1={fmt(p.py(-0.4))} x2={fmt(p.px(0))} y2={fmt(p.py(2.25))} stroke="#A8A69F" strokeWidth="0.9" />

      {/* Revolution arrow around x-axis */}
      <path
        d={`M ${fmt(p.px(4.25))} ${fmt(p.py(0) - 9)} A 4 9 0 1 1 ${fmt(p.px(4.25))} ${fmt(p.py(0) + 9)}`}
        fill="none"
        stroke="#141413"
        strokeWidth="1"
        markerEnd={`url(#m-${uid})`}
      />

      {/* Region flush on axis */}
      <path d={region} fill="#141413" fillOpacity="0.07" />
      <path d={curve} fill="none" stroke="#141413" strokeWidth="1.6" />

      {/* Vertical slice flush on y=0 */}
      <rect
        x={fmt(p.px(x0 - dx / 2))}
        y={fmt(p.py(R))}
        width={fmt(p.dxPx(dx))}
        height={fmt(p.dyPx(R))}
        fill={`url(#h-${uid})`}
        stroke="#141413"
        strokeWidth="1.3"
      />
      {/* Right-angle marker on axis */}
      <polyline
        points={`${fmt(p.px(x0 + dx / 2))},${fmt(p.py(0) - 6)} ${fmt(p.px(x0 + dx / 2) + 6)},${fmt(p.py(0) - 6)} ${fmt(p.px(x0 + dx / 2) + 6)},${fmt(p.py(0))}`}
        fill="none"
        stroke="#141413"
        strokeWidth="0.9"
      />

      {/* R dimension arrow */}
      <line
        x1={fmt(p.px(x0 - dx / 2) - 8)}
        y1={fmt(p.py(R) + 1.5)}
        x2={fmt(p.px(x0 - dx / 2) - 8)}
        y2={fmt(p.py(0) - 1.5)}
        stroke="#141413"
        strokeWidth="0.95"
        markerStart={`url(#m-${uid})`}
        markerEnd={`url(#m-${uid})`}
      />
      <text x={fmt(p.px(x0 - dx / 2) - 19)} y={fmt(p.py(R / 2) + 3.5)} fontSize="10.5" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
        R
      </text>
      <text x={fmt(p.px(x0))} y={fmt(p.py(0) + 12)} textAnchor="middle" fontSize="9.5" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
        dx
      </text>
      <text x={fmt(p.px(2.85))} y={fmt(p.py(0) + 12)} fontSize="8" fill="#575652" fontFamily="Plus Jakarta Sans, sans-serif">
        menempel (r = 0)
      </text>

      {/* Divider between 2D and 3D */}
      <line x1="8" y1="114" x2="252" y2="114" stroke="#ECECE7" strokeWidth="1" />
      <text x="6" y="128" fontSize="8.5" fill="#76756F" fontFamily="IBM Plex Mono, monospace">
        3D · KOIN PEJAL (TANPA LUBANG)
      </text>

      {/* Axis through 3D disk — kept cleanly clear of right-hand annotation */}
      <line x1="34" y1={cy} x2="156" y2={cy} stroke="#8A8982" strokeWidth="1" strokeDasharray="3.5 2.5" />

      {/* 3D Solid Disk rim + filled face */}
      <path
        d={`M ${cx - thick / 2} ${cy - coinRy} L ${cx + thick / 2} ${cy - coinRy} A ${coinRx} ${coinRy} 0 0 1 ${cx + thick / 2} ${cy + coinRy} L ${cx - thick / 2} ${cy + coinRy} A ${coinRx} ${coinRy} 0 0 0 ${cx - thick / 2} ${cy - coinRy} Z`}
        fill="#E6E5DF"
        stroke="#141413"
        strokeWidth="1.2"
      />
      {/* Left face (completely solid filled, NO hole!) */}
      <ellipse cx={cx - thick / 2} cy={cy} rx={coinRx} ry={coinRy} fill="#FFFFFF" stroke="#141413" strokeWidth="1.3" />
      <ellipse cx={cx - thick / 2} cy={cy} rx={coinRx} ry={coinRy} fill={`url(#h-${uid})`} />
      {/* Center dot + Radius R */}
      <circle cx={cx - thick / 2} cy={cy} r="2" fill="#141413" />
      <line
        x1={cx - thick / 2}
        y1={cy}
        x2={cx - thick / 2}
        y2={cy - coinRy + 2}
        stroke="#141413"
        strokeWidth="1.15"
        markerEnd={`url(#m-${uid})`}
      />
      <text x={cx - thick / 2 - 15} y={cy - coinRy / 2 + 3} fontSize="10.5" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
        R
      </text>

      {/* Thickness dx bracket cleanly below 3D header */}
      <line x1={cx - thick / 2} y1={cy - coinRy - 6} x2={cx + thick / 2} y2={cy - coinRy - 6} stroke="#141413" strokeWidth="0.9" />
      <line x1={cx - thick / 2} y1={cy - coinRy - 9} x2={cx - thick / 2} y2={cy - coinRy - 3} stroke="#141413" strokeWidth="0.9" />
      <line x1={cx + thick / 2} y1={cy - coinRy - 9} x2={cx + thick / 2} y2={cy - coinRy - 3} stroke="#141413" strokeWidth="0.9" />
      <text x={cx} y={cy - coinRy - 11} textAnchor="middle" fontSize="9.5" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
        dx
      </text>

      {/* Unobstructed solid annotation on right */}
      <text x="166" y={cy - 4} fontSize="9" fill="#141413" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Penampang
      </text>
      <text x="166" y={cy + 9} fontSize="9" fill="#575652" fontFamily="Plus Jakarta Sans, sans-serif">
        penuh = πR²
      </text>
    </svg>
  );
}

function WasherMiniPlate({ uid }: { uid: string }) {
  const p = createPlotter(
    { xMin: -0.35, xMax: 4.5, yMin: -0.55, yMax: 2.35 },
    { left: 18, top: 8, width: 224, height: 96 }
  );
  const x0 = 2.0;
  const dx = 0.28;
  const R = VOLUME_WASHER.R(x0);
  const r = VOLUME_WASHER.r(x0);
  const region = buildRegionPathX(p, VOLUME_WASHER.R, VOLUME_WASHER.r, 0, 4, 48);
  const outerCurve = buildFunctionPathX(p, VOLUME_WASHER.R, 0, 4.15, 48);
  const innerCurve = buildFunctionPathX(p, VOLUME_WASHER.r, 0, 4.15, 32);

  // 3D Hollow Washer coordinates (generous top margin below header)
  const cx = 104;
  const cy = 182;
  const outerRy = 30;
  const outerRx = 11;
  const innerRy = 14.5;
  const innerRx = 5.3;
  const thick = 16;

  return (
    <svg
      viewBox="0 0 260 226"
      className="w-full h-auto block"
      role="img"
      aria-label="Perbandingan Cincin (Washer): irisan tegak lurus dengan celah terhadap sumbu putar menghasilkan cincin berlubang"
    >
      <defs>
        <pattern id={`h-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.22" />
        </pattern>
        <marker id={`m-${uid}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#141413" />
        </marker>
        <marker id={`mm-${uid}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#6B6A64" />
        </marker>
      </defs>

      <text x="6" y="12" fontSize="8.5" fill="#76756F" fontFamily="IBM Plex Mono, monospace">
        2D · IRISAN ⊥ SUMBU + CELAH
      </text>

      {/* Axis of revolution (y = 0) */}
      <line x1={fmt(p.px(-0.25))} y1={fmt(p.py(0))} x2={fmt(p.px(4.35))} y2={fmt(p.py(0))} stroke="#141413" strokeWidth="1.2" strokeDasharray="4 2.5" />
      <line x1={fmt(p.px(0))} y1={fmt(p.py(-0.4))} x2={fmt(p.px(0))} y2={fmt(p.py(2.25))} stroke="#A8A69F" strokeWidth="0.9" />

      {/* Revolution arrow */}
      <path
        d={`M ${fmt(p.px(4.25))} ${fmt(p.py(0) - 9)} A 4 9 0 1 1 ${fmt(p.px(4.25))} ${fmt(p.py(0) + 9)}`}
        fill="none"
        stroke="#141413"
        strokeWidth="1"
        markerEnd={`url(#m-${uid})`}
      />

      {/* Region (between R and r, leaving clean white gap above axis!) */}
      <path d={region} fill="#141413" fillOpacity="0.08" />
      <path d={outerCurve} fill="none" stroke="#141413" strokeWidth="1.6" />
      <path d={innerCurve} fill="none" stroke="#6B6A64" strokeWidth="1.35" strokeDasharray="3.5 2" />

      {/* Representative slice strictly between r and R */}
      <rect
        x={fmt(p.px(x0 - dx / 2))}
        y={fmt(p.py(R))}
        width={fmt(p.dxPx(dx))}
        height={fmt(p.dyPx(R - r))}
        fill={`url(#h-${uid})`}
        stroke="#141413"
        strokeWidth="1.3"
      />
      {/* Dashed vertical projection across the empty gap down to axis */}
      <line
        x1={fmt(p.px(x0))}
        y1={fmt(p.py(r))}
        x2={fmt(p.px(x0))}
        y2={fmt(p.py(0))}
        stroke="#8A8982"
        strokeWidth="0.9"
        strokeDasharray="2 2"
      />

      {/* Outer R arrow (left of slice, axis -> R) */}
      <line
        x1={fmt(p.px(x0 - dx / 2) - 8)}
        y1={fmt(p.py(R) + 1.5)}
        x2={fmt(p.px(x0 - dx / 2) - 8)}
        y2={fmt(p.py(0) - 1.5)}
        stroke="#141413"
        strokeWidth="0.95"
        markerStart={`url(#m-${uid})`}
        markerEnd={`url(#m-${uid})`}
      />
      <text x={fmt(p.px(x0 - dx / 2) - 19)} y={fmt(p.py(R * 0.55) + 3)} fontSize="10.5" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
        R
      </text>

      {/* Inner r arrow (right of slice, axis -> r) */}
      <line
        x1={fmt(p.px(x0 + dx / 2) + 8)}
        y1={fmt(p.py(r) + 1.5)}
        x2={fmt(p.px(x0 + dx / 2) + 8)}
        y2={fmt(p.py(0) - 1.5)}
        stroke="#6B6A64"
        strokeWidth="0.95"
        markerStart={`url(#mm-${uid})`}
        markerEnd={`url(#mm-${uid})`}
      />
      <text x={fmt(p.px(x0 + dx / 2) + 13)} y={fmt(p.py(r * 0.45) + 3)} fontSize="10.5" fill="#575652" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
        r
      </text>
      <text x={fmt(p.px(x0))} y={fmt(p.py(0) + 12)} textAnchor="middle" fontSize="9.5" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
        dx
      </text>
      <text x={fmt(p.px(2.85))} y={fmt(p.py(0.32))} fontSize="8" fill="#575652" fontFamily="Plus Jakarta Sans, sans-serif">
        celah kosong
      </text>

      {/* Divider */}
      <line x1="8" y1="114" x2="252" y2="114" stroke="#ECECE7" strokeWidth="1" />
      <text x="6" y="128" fontSize="8.5" fill="#76756F" fontFamily="IBM Plex Mono, monospace">
        3D · CINCIN BERLUBANG (πR² − πr²)
      </text>

      {/* Axis through washer — stops cleanly before right-hand label */}
      <line x1="34" y1={cy} x2="156" y2={cy} stroke="#8A8982" strokeWidth="1" strokeDasharray="3.5 2.5" />

      {/* Outer cylindrical rim */}
      <path
        d={`M ${cx - thick / 2} ${cy - outerRy} L ${cx + thick / 2} ${cy - outerRy} A ${outerRx} ${outerRy} 0 0 1 ${cx + thick / 2} ${cy + outerRy} L ${cx - thick / 2} ${cy + outerRy} A ${outerRx} ${outerRy} 0 0 0 ${cx - thick / 2} ${cy - outerRy} Z`}
        fill="#E6E5DF"
        stroke="#141413"
        strokeWidth="1.2"
      />
      {/* Left face outer solid */}
      <ellipse cx={cx - thick / 2} cy={cy} rx={outerRx} ry={outerRy} fill="#FFFFFF" stroke="#141413" strokeWidth="1.3" />
      <ellipse cx={cx - thick / 2} cy={cy} rx={outerRx} ry={outerRy} fill={`url(#h-${uid})`} />

      {/* Pure white HOLLOW INNER HOLE */}
      <ellipse cx={cx - thick / 2} cy={cy} rx={innerRx} ry={innerRy} fill="#FFFFFF" stroke="#141413" strokeWidth="1.2" />
      {/* Inner bore depth arc (right edge inside hole) */}
      <path
        d={`M ${cx - thick / 2 + 3.2} ${cy - innerRy + 2} A ${innerRx} ${innerRy} 0 0 0 ${cx - thick / 2 + 3.2} ${cy + innerRy - 2}`}
        fill="none"
        stroke="#8A8982"
        strokeWidth="0.9"
      />

      {/* Center dot + R (up) + r (down) */}
      <circle cx={cx - thick / 2} cy={cy} r="1.8" fill="#141413" />
      <line x1={cx - thick / 2} y1={cy} x2={cx - thick / 2} y2={cy - outerRy + 2} stroke="#141413" strokeWidth="1.1" markerEnd={`url(#m-${uid})`} />
      <text x={cx - thick / 2 - 15} y={cy - outerRy + 11} fontSize="10.5" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
        R
      </text>
      <line x1={cx - thick / 2} y1={cy} x2={cx - thick / 2} y2={cy + innerRy - 1.5} stroke="#6B6A64" strokeWidth="1.05" markerEnd={`url(#mm-${uid})`} />
      <text x={cx - thick / 2 - 13} y={cy + innerRy - 1} fontSize="10" fill="#575652" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
        r
      </text>

      {/* Thickness dx bracket cleanly below 3D header */}
      <line x1={cx - thick / 2} y1={cy - outerRy - 6} x2={cx + thick / 2} y2={cy - outerRy - 6} stroke="#141413" strokeWidth="0.9" />
      <line x1={cx - thick / 2} y1={cy - outerRy - 9} x2={cx - thick / 2} y2={cy - outerRy - 3} stroke="#141413" strokeWidth="0.9" />
      <line x1={cx + thick / 2} y1={cy - outerRy - 9} x2={cx + thick / 2} y2={cy - outerRy - 3} stroke="#141413" strokeWidth="0.9" />
      <text x={cx} y={cy - outerRy - 11} textAnchor="middle" fontSize="9.5" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
        dx
      </text>

      {/* Unobstructed hole callout */}
      <text x="164" y={cy - 4} fontSize="9" fill="#141413" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Lubang tengah
      </text>
      <text x="164" y={cy + 9} fontSize="9" fill="#575652" fontFamily="Plus Jakarta Sans, sans-serif">
        buang πr²
      </text>
    </svg>
  );
}

function ShellMiniPlate({ uid }: { uid: string }) {
  const p = createPlotter(
    { xMin: -0.45, xMax: 2.35, yMin: -0.22, yMax: 1.28 },
    { left: 22, top: 8, width: 220, height: 96 }
  );
  const x0 = 1.25;
  const dx = 0.16;
  const h = VOLUME_SHELL.h(x0);
  const region = buildRegionPathX(p, VOLUME_SHELL.h, () => 0, 0, 2, 48);
  const curve = buildFunctionPathX(p, VOLUME_SHELL.h, 0, 2, 48);

  // 3D Shell cylinder (left) + Unrolled flat slab (right) in lower half y: 128..224
  const cylCx = 64;
  const cylTop = 154;
  const cylBot = 202;
  const cylRx = 33;
  const cylRy = 8;

  return (
    <svg
      viewBox="0 0 260 226"
      className="w-full h-auto block"
      role="img"
      aria-label="Perbandingan Kulit Tabung (Shell): irisan sejajar sumbu putar menghasilkan selubung tabung yang jika dibentangkan menjadi lembaran 2 pi r kali h kali dx"
    >
      <defs>
        <pattern id={`h-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.22" />
        </pattern>
        <marker id={`m-${uid}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#141413" />
        </marker>
      </defs>

      <text x="6" y="12" fontSize="8.5" fill="#76756F" fontFamily="IBM Plex Mono, monospace">
        2D · IRISAN ∥ SUMBU PUTAR
      </text>

      {/* Horizontal x-axis */}
      <line x1={fmt(p.px(-0.35))} y1={fmt(p.py(0))} x2={fmt(p.px(2.25))} y2={fmt(p.py(0))} stroke="#A8A69F" strokeWidth="0.9" />
      {/* Vertical Axis of Revolution (y-axis, x = 0) */}
      <line x1={fmt(p.px(0))} y1={fmt(p.py(-0.15))} x2={fmt(p.px(0))} y2={fmt(p.py(1.22))} stroke="#141413" strokeWidth="1.2" strokeDasharray="4 2.5" />
      {/* Revolution arrow around y-axis */}
      <path
        d={`M ${fmt(p.px(0) - 9)} ${fmt(p.py(1.12))} A 9 3.5 0 1 0 ${fmt(p.px(0) + 9)} ${fmt(p.py(1.12))}`}
        fill="none"
        stroke="#141413"
        strokeWidth="1"
        markerEnd={`url(#m-${uid})`}
      />

      {/* Shaded region y = 2x - x^2 */}
      <path d={region} fill="#141413" fillOpacity="0.07" />
      <path d={curve} fill="none" stroke="#141413" strokeWidth="1.6" />

      {/* Parallel vertical slice at x0 */}
      <rect
        x={fmt(p.px(x0 - dx / 2))}
        y={fmt(p.py(h))}
        width={fmt(p.dxPx(dx))}
        height={fmt(p.dyPx(h))}
        fill={`url(#h-${uid})`}
        stroke="#141413"
        strokeWidth="1.3"
      />

      {/* Horizontal radius r arrow from axis x=0 to slice */}
      <line
        x1={fmt(p.px(0) + 2)}
        y1={fmt(p.py(h * 0.55))}
        x2={fmt(p.px(x0 - dx / 2) - 2)}
        y2={fmt(p.py(h * 0.55))}
        stroke="#141413"
        strokeWidth="0.95"
        markerStart={`url(#m-${uid})`}
        markerEnd={`url(#m-${uid})`}
      />
      <text x={fmt(p.px(x0 / 2) - 3)} y={fmt(p.py(h * 0.55) - 4)} textAnchor="middle" fontSize="10" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
        r
      </text>

      {/* Height h arrow on right of slice */}
      <line
        x1={fmt(p.px(x0 + dx / 2) + 7)}
        y1={fmt(p.py(h) + 1.5)}
        x2={fmt(p.px(x0 + dx / 2) + 7)}
        y2={fmt(p.py(0) - 1.5)}
        stroke="#141413"
        strokeWidth="0.95"
        markerStart={`url(#m-${uid})`}
        markerEnd={`url(#m-${uid})`}
      />
      <text x={fmt(p.px(x0 + dx / 2) + 12)} y={fmt(p.py(h / 2) + 3)} fontSize="10" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
        h
      </text>
      <text x={fmt(p.px(x0))} y={fmt(p.py(0) + 12)} textAnchor="middle" fontSize="9.5" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
        dx
      </text>

      {/* Divider */}
      <line x1="8" y1="114" x2="252" y2="114" stroke="#ECECE7" strokeWidth="1" />
      <text x="6" y="128" fontSize="8.5" fill="#76756F" fontFamily="IBM Plex Mono, monospace">
        3D · TABUNG TIPIS → DIBENTANGKAN
      </text>

      {/* Vertical axis through 3D shell */}
      <line x1={cylCx} y1="138" x2={cylCx} y2="216" stroke="#8A8982" strokeWidth="1" strokeDasharray="3 2" />

      {/* 3D Hollow Cylindrical Shell */}
      <path d={buildHorizontalEllipseHalf(cylCx, cylBot, cylRx, cylRy, 'back')} fill="none" stroke="#9B9A93" strokeWidth="0.9" strokeDasharray="2.5 2" />
      <path
        d={buildVerticalFrustumFrontBand(cylCx, cylTop, cylBot, cylRx, cylRx, cylRy / cylRx)}
        fill="#E9E8E2"
        fillOpacity="0.85"
        stroke="#141413"
        strokeWidth="1.2"
      />
      <path
        d={buildVerticalFrustumFrontBand(cylCx, cylTop, cylBot, cylRx, cylRx, cylRy / cylRx)}
        fill={`url(#h-${uid})`}
      />
      {/* Top hollow rim (outer + inner thin wall) */}
      <ellipse cx={cylCx} cy={cylTop} rx={cylRx} ry={cylRy} fill="#FFFFFF" fillOpacity="0.92" stroke="#141413" strokeWidth="1.25" />
      <ellipse cx={cylCx} cy={cylTop} rx={cylRx - 3.5} ry={cylRy - 1.2} fill="#FFFFFF" stroke="#6B6A64" strokeWidth="0.8" />
      {/* Radius r on top rim with crisp halo */}
      <line x1={cylCx} y1={cylTop} x2={cylCx + cylRx - 2} y2={cylTop} stroke="#141413" strokeWidth="1" markerEnd={`url(#m-${uid})`} />
      <text
        x={cylCx + cylRx / 2}
        y={cylTop - 10}
        textAnchor="middle"
        fontSize="9.5"
        fill="#141413"
        fontStyle="italic"
        fontWeight="600"
        fontFamily="Georgia, serif"
      >
        r
      </text>
      <text x={cylCx - cylRx - 11} y={(cylTop + cylBot) / 2 + 3} fontSize="9.5" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
        h
      </text>

      {/* Unroll arrow */}
      <line x1="104" y1="178" x2="124" y2="178" stroke="#141413" strokeWidth="1.1" markerEnd={`url(#m-${uid})`} />
      <text x="114" y="172" textAnchor="middle" fontSize="7.5" fill="#6B6A64" fontFamily="Plus Jakarta Sans, sans-serif">
        buka
      </text>

      {/* Unrolled Rectangular Slab (2*pi*r x h x dx) with clean right margin */}
      <polygon points="134,158 140,152 238,152 232,158" fill="#DDDCD6" stroke="#141413" strokeWidth="1" strokeLinejoin="round" />
      <polygon points="232,158 238,152 238,196 232,202" fill="#CFCec7" stroke="#141413" strokeWidth="1" strokeLinejoin="round" />
      <rect x="134" y="158" width="98" height="44" fill="#F6F6F2" stroke="#141413" strokeWidth="1.2" />
      <rect x="134" y="158" width="98" height="44" fill={`url(#h-${uid})`} />
      <text x="183" y="216" textAnchor="middle" fontSize="9.5" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
        keliling = 2πr
      </text>
      <text x="183" y="183" textAnchor="middle" fontSize="9.5" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
        h
      </text>
      <text x="242" y="149" textAnchor="middle" fontSize="8.5" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">
        dx
      </text>
    </svg>
  );
}

// ============================================================================
// SECTION B INTERACTIVE 2D <-> 3D STAGES
// ============================================================================

function DiskInteractiveStage({ t, uid }: { t: number; uid: string }) {
  const x0 = VOLUME_DISK.a + t * (VOLUME_DISK.b - VOLUME_DISK.a);
  const dx = 0.24;
  const R = VOLUME_DISK.R(x0);
  const dVcoeff = R * R;

  // 2D Plot
  const p2 = createPlotter(
    { xMin: -0.4, xMax: 4.5, yMin: -0.5, yMax: 2.45 },
    { left: 26, top: 14, width: 226, height: 148 }
  );
  // 3D Plot (symmetric around y = 0)
  const p3 = createPlotter(
    { xMin: -0.4, xMax: 4.6, yMin: -2.45, yMax: 2.45 },
    { left: 18, top: 14, width: 254, height: 148 }
  );

  const cxL = p3.px(x0 - dx / 2);
  const cxR = p3.px(x0 + dx / 2);
  const cy0 = p3.py(0);
  const rPxL = p3.dyPx(VOLUME_DISK.R(x0 - dx / 2));
  const rPxR = p3.dyPx(VOLUME_DISK.R(x0 + dx / 2));
  const rEndPx = p3.dyPx(VOLUME_DISK.R(4));

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 2D */}
        <div className="bg-white border border-[#E5E5E0] rounded p-3">
          <div className="flex items-baseline justify-between text-[11px] mb-1.5">
            <span className="font-semibold text-[#141413]">Sketsa 2D · y = √x diputar sumbu-x</span>
            <span className="font-mono text-[#6B6A64] tabular-nums">x = {x0.toFixed(2)}</span>
          </div>
          <svg viewBox="0 0 274 176" className="w-full h-auto block" role="img" aria-label="Sketsa 2D metode cakram">
            <defs>
              <pattern id={`h2-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.2" />
              </pattern>
              <marker id={`a2-${uid}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#141413" />
              </marker>
            </defs>
            <line x1={fmt(p2.px(-0.25))} y1={fmt(p2.py(0))} x2={fmt(p2.px(4.35))} y2={fmt(p2.py(0))} stroke="#141413" strokeWidth="1.2" strokeDasharray="4 2.5" />
            <line x1={fmt(p2.px(0))} y1={fmt(p2.py(-0.35))} x2={fmt(p2.px(0))} y2={fmt(p2.py(2.35))} stroke="#A8A69F" strokeWidth="1" />
            <path d={buildRegionPathX(p2, VOLUME_DISK.R, VOLUME_DISK.r, 0, 4, 64)} fill="#141413" fillOpacity="0.06" />
            <path d={buildFunctionPathX(p2, VOLUME_DISK.R, 0, 4.15, 64)} fill="none" stroke="#141413" strokeWidth="1.6" />
            <line x1={fmt(p2.px(4))} y1={fmt(p2.py(2))} x2={fmt(p2.px(4))} y2={fmt(p2.py(0))} stroke="#A8A69F" strokeDasharray="2.5 2.5" />
            <rect
              x={fmt(p2.px(x0 - dx / 2))}
              y={fmt(p2.py(R))}
              width={fmt(p2.dxPx(dx))}
              height={fmt(p2.dyPx(R))}
              fill={`url(#h2-${uid})`}
              stroke="#141413"
              strokeWidth="1.35"
            />
            <line
              x1={fmt(p2.px(x0 - dx / 2) - 8)}
              y1={fmt(p2.py(R) + 2)}
              x2={fmt(p2.px(x0 - dx / 2) - 8)}
              y2={fmt(p2.py(0) - 2)}
              stroke="#141413"
              strokeWidth="1"
              markerStart={`url(#a2-${uid})`}
              markerEnd={`url(#a2-${uid})`}
            />
            <text x={fmt(p2.px(x0 - dx / 2) - 21)} y={fmt(p2.py(R / 2) + 3)} fontSize="10.5" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
              R
            </text>
            <text x={fmt(p2.px(4) - 4)} y={fmt(p2.py(0) + 13)} fontSize="9.5" fill="#575652" fontFamily="IBM Plex Mono, monospace">
              4
            </text>
            <text x={fmt(p2.px(x0))} y={fmt(p2.py(0) + 13)} textAnchor="middle" fontSize="9.5" fill="#141413" fontStyle="italic" fontFamily="Georgia, serif">
              dx
            </text>
          </svg>
        </div>

        {/* 3D */}
        <div className="bg-white border border-[#E5E5E0] rounded p-3">
          <div className="flex items-baseline justify-between text-[11px] mb-1.5">
            <span className="font-semibold text-[#141413]">Benda Putar 3D · Koin Pejal (Disk)</span>
            <span className="font-mono text-[#6B6A64] tabular-nums">R = {R.toFixed(2)}</span>
          </div>
          <svg viewBox="0 0 290 176" className="w-full h-auto block" role="img" aria-label="Benda putar 3D metode cakram dengan irisan koin pejal">
            <defs>
              <pattern id={`h3-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.22" />
              </pattern>
            </defs>
            {/* Axis */}
            <line x1={fmt(p3.px(-0.25))} y1={fmt(cy0)} x2={fmt(p3.px(4.45))} y2={fmt(cy0)} stroke="#8A8982" strokeWidth="1" strokeDasharray="4 2.5" />
            {/* Full 3D paraboloid silhouette */}
            <path d={buildRegionPathX(p3, VOLUME_DISK.R, (x) => -VOLUME_DISK.R(x), 0, 4, 64)} fill="#141413" fillOpacity="0.04" />
            <path d={buildFunctionPathX(p3, VOLUME_DISK.R, 0, 4, 64)} fill="none" stroke="#8A8982" strokeWidth="1.2" />
            <path d={buildFunctionPathX(p3, (x) => -VOLUME_DISK.R(x), 0, 4, 64)} fill="none" stroke="#8A8982" strokeWidth="1.2" />
            {/* End cap ellipse at x = 4 */}
            <path d={buildVerticalEllipseHalf(p3.px(4), cy0, rEndPx * 0.28, rEndPx, 'back')} fill="none" stroke="#B5B4AD" strokeWidth="1" strokeDasharray="3 2" />
            <path d={buildVerticalEllipseHalf(p3.px(4), cy0, rEndPx * 0.28, rEndPx, 'front')} fill="none" stroke="#8A8982" strokeWidth="1.2" />

            {/* Highlighted 3D Disk Slice at x0 */}
            <path d={buildVerticalEllipseHalf(cxL, cy0, rPxL * 0.28, rPxL, 'back')} fill="none" stroke="#6B6A64" strokeWidth="1" strokeDasharray="2.5 2" />
            <path d={buildHorizontalFrustumFrontBand(cxL, cxR, cy0, rPxL, rPxR, 0.28)} fill="#E3E2DC" stroke="#141413" strokeWidth="1.3" />
            <ellipse cx={cxL} cy={cy0} rx={Math.max(1, rPxL * 0.28)} ry={rPxL} fill="#FFFFFF" stroke="#141413" strokeWidth="1.25" />
            <ellipse cx={cxL} cy={cy0} rx={Math.max(1, rPxL * 0.28)} ry={rPxL} fill={`url(#h3-${uid})`} />
            <circle cx={cxL} cy={cy0} r="2" fill="#141413" />
            <line x1={cxL} y1={cy0} x2={cxL} y2={cy0 - rPxL} stroke="#141413" strokeWidth="1.2" />
            <text x={cxL - 12} y={cy0 - rPxL / 2 + 3} fontSize="10" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
              R
            </text>
          </svg>
        </div>
      </div>

      {/* Live readout strip */}
      <div className="px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#575652]">
          Pada <span className="font-mono text-[#141413] tabular-nums">x = {x0.toFixed(2)}</span>: jari-jari <span className="font-mono text-[#141413] tabular-nums">R = √x = {R.toFixed(2)}</span>, tanpa lubang (<span className="font-mono text-[#141413]">r = 0</span>)
        </span>
        <span className="font-mono text-[#141413] font-medium tabular-nums">
          dV = π({R.toFixed(2)})² dx = {dVcoeff.toFixed(2)}π dx
        </span>
      </div>
    </div>
  );
}

function WasherInteractiveStage({ t, uid }: { t: number; uid: string }) {
  const x0 = 0.4 + t * 3.1; // strictly inside (0, 4) so hole is always clearly visible
  const dx = 0.24;
  const R = VOLUME_WASHER.R(x0);
  const r = VOLUME_WASHER.r(x0);
  const diffSq = R * R - r * r;

  const p2 = createPlotter(
    { xMin: -0.4, xMax: 4.5, yMin: -0.5, yMax: 2.45 },
    { left: 26, top: 14, width: 226, height: 148 }
  );
  const p3 = createPlotter(
    { xMin: -0.4, xMax: 4.6, yMin: -2.45, yMax: 2.45 },
    { left: 18, top: 14, width: 254, height: 148 }
  );

  const cxL = p3.px(x0 - dx / 2);
  const cxR = p3.px(x0 + dx / 2);
  const cy0 = p3.py(0);
  const RpxL = p3.dyPx(VOLUME_WASHER.R(x0 - dx / 2));
  const RpxR = p3.dyPx(VOLUME_WASHER.R(x0 + dx / 2));
  const rpxL = p3.dyPx(VOLUME_WASHER.r(x0 - dx / 2));
  const rEndPx = p3.dyPx(2);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 2D */}
        <div className="bg-white border border-[#E5E5E0] rounded p-3">
          <div className="flex items-baseline justify-between text-[11px] mb-1.5">
            <span className="font-semibold text-[#141413]">Sketsa 2D · antara y = √x dan y = x/2</span>
            <span className="font-mono text-[#6B6A64] tabular-nums">x = {x0.toFixed(2)}</span>
          </div>
          <svg viewBox="0 0 274 176" className="w-full h-auto block" role="img" aria-label="Sketsa 2D metode cincin">
            <defs>
              <pattern id={`h2-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.2" />
              </pattern>
              <marker id={`a2-${uid}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#141413" />
              </marker>
            </defs>
            <line x1={fmt(p2.px(-0.25))} y1={fmt(p2.py(0))} x2={fmt(p2.px(4.35))} y2={fmt(p2.py(0))} stroke="#141413" strokeWidth="1.2" strokeDasharray="4 2.5" />
            <line x1={fmt(p2.px(0))} y1={fmt(p2.py(-0.35))} x2={fmt(p2.px(0))} y2={fmt(p2.py(2.35))} stroke="#A8A69F" strokeWidth="1" />
            <path d={buildRegionPathX(p2, VOLUME_WASHER.R, VOLUME_WASHER.r, 0, 4, 64)} fill="#141413" fillOpacity="0.08" />
            <path d={buildFunctionPathX(p2, VOLUME_WASHER.R, 0, 4.15, 64)} fill="none" stroke="#141413" strokeWidth="1.6" />
            <path d={buildFunctionPathX(p2, VOLUME_WASHER.r, 0, 4.15, 32)} fill="none" stroke="#6B6A64" strokeWidth="1.4" strokeDasharray="4 2.5" />
            {/* Slice */}
            <rect
              x={fmt(p2.px(x0 - dx / 2))}
              y={fmt(p2.py(R))}
              width={fmt(p2.dxPx(dx))}
              height={fmt(p2.dyPx(R - r))}
              fill={`url(#h2-${uid})`}
              stroke="#141413"
              strokeWidth="1.35"
            />
            <line x1={fmt(p2.px(x0))} y1={fmt(p2.py(r))} x2={fmt(p2.px(x0))} y2={fmt(p2.py(0))} stroke="#9B9A93" strokeDasharray="2 2" />
            {/* R arrow */}
            <line x1={fmt(p2.px(x0 - dx / 2) - 8)} y1={fmt(p2.py(R) + 1.5)} x2={fmt(p2.px(x0 - dx / 2) - 8)} y2={fmt(p2.py(0) - 1.5)} stroke="#141413" strokeWidth="1" markerStart={`url(#a2-${uid})`} markerEnd={`url(#a2-${uid})`} />
            <text x={fmt(p2.px(x0 - dx / 2) - 20)} y={fmt(p2.py(R * 0.55) + 3)} fontSize="10.5" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
              R
            </text>
            {/* r arrow */}
            <line x1={fmt(p2.px(x0 + dx / 2) + 8)} y1={fmt(p2.py(r) + 1.5)} x2={fmt(p2.px(x0 + dx / 2) + 8)} y2={fmt(p2.py(0) - 1.5)} stroke="#6B6A64" strokeWidth="1" markerStart={`url(#a2-${uid})`} markerEnd={`url(#a2-${uid})`} />
            <text x={fmt(p2.px(x0 + dx / 2) + 13)} y={fmt(p2.py(r * 0.45) + 3)} fontSize="10" fill="#575652" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
              r
            </text>
            {VOLUME_WASHER.intersections.map((pt, i) => (
              <circle key={i} cx={fmt(p2.px(pt.x))} cy={fmt(p2.py(pt.y))} r="2.8" fill="#141413" stroke="#FFFFFF" strokeWidth="1" />
            ))}
          </svg>
        </div>

        {/* 3D */}
        <div className="bg-white border border-[#E5E5E0] rounded p-3">
          <div className="flex items-baseline justify-between text-[11px] mb-1.5">
            <span className="font-semibold text-[#141413]">Benda Putar 3D · Cincin Berlubang (Washer)</span>
            <span className="font-mono text-[#6B6A64] tabular-nums">R = {R.toFixed(2)} · r = {r.toFixed(2)}</span>
          </div>
          <svg viewBox="0 0 290 176" className="w-full h-auto block" role="img" aria-label="Benda putar 3D metode cincin dengan lubang kerucut di tengah">
            <defs>
              <pattern id={`h3-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.22" />
              </pattern>
            </defs>
            <line x1={fmt(p3.px(-0.25))} y1={fmt(cy0)} x2={fmt(p3.px(4.45))} y2={fmt(cy0)} stroke="#8A8982" strokeWidth="1" strokeDasharray="4 2.5" />
            {/* Outer paraboloid + inner conical cavity */}
            <path d={buildRegionPathX(p3, VOLUME_WASHER.R, (x) => -VOLUME_WASHER.R(x), 0, 4, 64)} fill="#141413" fillOpacity="0.04" />
            <path d={buildFunctionPathX(p3, VOLUME_WASHER.R, 0, 4, 64)} fill="none" stroke="#8A8982" strokeWidth="1.2" />
            <path d={buildFunctionPathX(p3, (x) => -VOLUME_WASHER.R(x), 0, 4, 64)} fill="none" stroke="#8A8982" strokeWidth="1.2" />
            <path d={buildFunctionPathX(p3, VOLUME_WASHER.r, 0, 4, 32)} fill="none" stroke="#A8A69F" strokeWidth="1" strokeDasharray="3 2" />
            <path d={buildFunctionPathX(p3, (x) => -VOLUME_WASHER.r(x), 0, 4, 32)} fill="none" stroke="#A8A69F" strokeWidth="1" strokeDasharray="3 2" />
            <path d={buildVerticalEllipseHalf(p3.px(4), cy0, rEndPx * 0.28, rEndPx, 'front')} fill="none" stroke="#8A8982" strokeWidth="1.2" />

            {/* Highlighted 3D Washer Ring at x0 */}
            <path d={buildHorizontalFrustumFrontBand(cxL, cxR, cy0, RpxL, RpxR, 0.28)} fill="#E3E2DC" stroke="#141413" strokeWidth="1.3" />
            <ellipse cx={cxL} cy={cy0} rx={Math.max(1, RpxL * 0.28)} ry={RpxL} fill="#FFFFFF" stroke="#141413" strokeWidth="1.25" />
            <ellipse cx={cxL} cy={cy0} rx={Math.max(1, RpxL * 0.28)} ry={RpxL} fill={`url(#h3-${uid})`} />
            {/* Pure white inner hole */}
            <ellipse cx={cxL} cy={cy0} rx={Math.max(0.8, rpxL * 0.28)} ry={rpxL} fill="#FFFFFF" stroke="#141413" strokeWidth="1.2" />
            <circle cx={cxL} cy={cy0} r="1.8" fill="#141413" />
            <line x1={cxL} y1={cy0} x2={cxL} y2={cy0 - RpxL} stroke="#141413" strokeWidth="1.15" />
            <line x1={cxL} y1={cy0} x2={cxL} y2={cy0 + rpxL} stroke="#6B6A64" strokeWidth="1.1" />
            <text x={cxL - 12} y={cy0 - RpxL + 10} fontSize="10" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
              R
            </text>
            <text x={cxL - 10} y={cy0 + rpxL - 1} fontSize="9.5" fill="#575652" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
              r
            </text>
          </svg>
        </div>
      </div>

      <div className="px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#575652]">
          Pada <span className="font-mono text-[#141413] tabular-nums">x = {x0.toFixed(2)}</span>: luar <span className="font-mono text-[#141413] tabular-nums">R = {R.toFixed(2)}</span>, lubang dalam <span className="font-mono text-[#141413] tabular-nums">r = {r.toFixed(2)}</span>
        </span>
        <span className="font-mono text-[#141413] font-medium tabular-nums">
          dV = π({R.toFixed(2)}² − {r.toFixed(2)}²) dx = {diffSq.toFixed(2)}π dx
        </span>
      </div>
    </div>
  );
}

function ShellInteractiveStage({ t, uid }: { t: number; uid: string }) {
  const x0 = 0.25 + t * 1.5; // strictly inside (0, 2)
  const dx = 0.14;
  const r = VOLUME_SHELL.r(x0);
  const h = VOLUME_SHELL.h(x0);
  const shellCoeff = 2 * r * h;

  const p2 = createPlotter(
    { xMin: -0.45, xMax: 2.35, yMin: -0.22, yMax: 1.25 },
    { left: 26, top: 14, width: 226, height: 148 }
  );
  // 3D symmetric around x = 0 (y-axis)
  const p3 = createPlotter(
    { xMin: -2.35, xMax: 2.35, yMin: -0.35, yMax: 1.32 },
    { left: 16, top: 14, width: 258, height: 148 }
  );

  const cx = p3.px(0);
  const cyTop = p3.py(h);
  const cyBot = p3.py(0);
  const rPx = p3.dxPx(r);
  const ellRy = Math.max(4, rPx * 0.2);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 2D */}
        <div className="bg-white border border-[#E5E5E0] rounded p-3">
          <div className="flex items-baseline justify-between text-[11px] mb-1.5">
            <span className="font-semibold text-[#141413]">Sketsa 2D · y = 2x − x² diputar sumbu-y</span>
            <span className="font-mono text-[#6B6A64] tabular-nums">x = {x0.toFixed(2)}</span>
          </div>
          <svg viewBox="0 0 274 176" className="w-full h-auto block" role="img" aria-label="Sketsa 2D metode kulit tabung">
            <defs>
              <pattern id={`h2-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.2" />
              </pattern>
              <marker id={`a2-${uid}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="#141413" />
              </marker>
            </defs>
            <line x1={fmt(p2.px(-0.35))} y1={fmt(p2.py(0))} x2={fmt(p2.px(2.25))} y2={fmt(p2.py(0))} stroke="#A8A69F" strokeWidth="1" />
            <line x1={fmt(p2.px(0))} y1={fmt(p2.py(-0.16))} x2={fmt(p2.px(0))} y2={fmt(p2.py(1.18))} stroke="#141413" strokeWidth="1.2" strokeDasharray="4 2.5" />
            <path d={buildRegionPathX(p2, VOLUME_SHELL.h, () => 0, 0, 2, 64)} fill="#141413" fillOpacity="0.06" />
            <path d={buildFunctionPathX(p2, VOLUME_SHELL.h, 0, 2, 64)} fill="none" stroke="#141413" strokeWidth="1.6" />
            <rect
              x={fmt(p2.px(x0 - dx / 2))}
              y={fmt(p2.py(h))}
              width={fmt(p2.dxPx(dx))}
              height={fmt(p2.dyPx(h))}
              fill={`url(#h2-${uid})`}
              stroke="#141413"
              strokeWidth="1.35"
            />
            {/* Radius r */}
            <line x1={fmt(p2.px(0) + 2)} y1={fmt(p2.py(h * 0.55))} x2={fmt(p2.px(x0 - dx / 2) - 2)} y2={fmt(p2.py(h * 0.55))} stroke="#141413" strokeWidth="1" markerStart={`url(#a2-${uid})`} markerEnd={`url(#a2-${uid})`} />
            <text x={fmt(p2.px(x0 / 2))} y={fmt(p2.py(h * 0.55) - 5)} textAnchor="middle" fontSize="10" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
              r = x
            </text>
            {/* Height h */}
            <line x1={fmt(p2.px(x0 + dx / 2) + 7)} y1={fmt(p2.py(h) + 1.5)} x2={fmt(p2.px(x0 + dx / 2) + 7)} y2={fmt(p2.py(0) - 1.5)} stroke="#141413" strokeWidth="1" markerStart={`url(#a2-${uid})`} markerEnd={`url(#a2-${uid})`} />
            <text x={fmt(p2.px(x0 + dx / 2) + 13)} y={fmt(p2.py(h / 2) + 3)} fontSize="10" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
              h
            </text>
          </svg>
        </div>

        {/* 3D */}
        <div className="bg-white border border-[#E5E5E0] rounded p-3">
          <div className="flex items-baseline justify-between text-[11px] mb-1.5">
            <span className="font-semibold text-[#141413]">Benda Putar 3D · Selubung Kulit Tabung</span>
            <span className="font-mono text-[#6B6A64] tabular-nums">r = {r.toFixed(2)} · h = {h.toFixed(2)}</span>
          </div>
          <svg viewBox="0 0 290 176" className="w-full h-auto block" role="img" aria-label="Benda putar 3D metode kulit tabung">
            <defs>
              <pattern id={`h3-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.22" />
              </pattern>
            </defs>
            {/* Axis of rotation (y-axis) */}
            <line x1={fmt(cx)} y1={fmt(p3.py(-0.28))} x2={fmt(cx)} y2={fmt(p3.py(1.26))} stroke="#8A8982" strokeWidth="1" strokeDasharray="4 2.5" />
            {/* Full 3D mirrored silhouettes */}
            <path d={buildRegionPathX(p3, VOLUME_SHELL.h, () => 0, 0, 2, 48)} fill="#141413" fillOpacity="0.04" />
            <path d={buildRegionPathX(p3, (x) => VOLUME_SHELL.h(-x), () => 0, -2, 0, 48)} fill="#141413" fillOpacity="0.04" />
            <path d={buildFunctionPathX(p3, VOLUME_SHELL.h, 0, 2, 48)} fill="none" stroke="#9B9A93" strokeWidth="1.15" />
            <path d={buildFunctionPathX(p3, (x) => VOLUME_SHELL.h(-x), -2, 0, 48)} fill="none" stroke="#9B9A93" strokeWidth="1.15" />
            <ellipse cx={fmt(cx)} cy={fmt(cyBot)} rx={fmt(p3.dxPx(2))} ry={fmt(p3.dxPx(2) * 0.2)} fill="none" stroke="#C6C5BE" strokeWidth="1" />

            {/* Highlighted 3D Cylindrical Shell at radius r, height h */}
            <path d={buildHorizontalEllipseHalf(cx, cyBot, rPx, ellRy, 'back')} fill="none" stroke="#8A8982" strokeWidth="0.9" strokeDasharray="2.5 2" />
            <path
              d={buildVerticalFrustumFrontBand(cx, cyTop, cyBot, rPx, rPx, ellRy / Math.max(1, rPx))}
              fill="#E5E4DE"
              fillOpacity="0.82"
              stroke="#141413"
              strokeWidth="1.25"
            />
            <path
              d={buildVerticalFrustumFrontBand(cx, cyTop, cyBot, rPx, rPx, ellRy / Math.max(1, rPx))}
              fill={`url(#h3-${uid})`}
            />
            <ellipse cx={fmt(cx)} cy={fmt(cyTop)} rx={fmt(rPx)} ry={fmt(ellRy)} fill="#FFFFFF" fillOpacity="0.88" stroke="#141413" strokeWidth="1.25" />
            <ellipse cx={fmt(cx)} cy={fmt(cyTop)} rx={fmt(Math.max(1, rPx - 3.5))} ry={fmt(Math.max(0.8, ellRy - 0.9))} fill="#FFFFFF" stroke="#6B6A64" strokeWidth="0.8" />
            <line x1={fmt(cx)} y1={fmt(cyTop)} x2={fmt(cx + rPx)} y2={fmt(cyTop)} stroke="#141413" strokeWidth="1.1" />
            <text x={fmt(cx + rPx / 2)} y={fmt(cyTop - 4)} textAnchor="middle" fontSize="9.5" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
              r
            </text>
          </svg>
        </div>
      </div>

      <div className="px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#575652]">
          Pada <span className="font-mono text-[#141413] tabular-nums">x = {x0.toFixed(2)}</span>: keliling <span className="font-mono text-[#141413] tabular-nums">2πr = {(2 * r).toFixed(2)}π</span>, tinggi <span className="font-mono text-[#141413] tabular-nums">h = {h.toFixed(2)}</span>
        </span>
        <span className="font-mono text-[#141413] font-medium tabular-nums">
          dV = 2π({r.toFixed(2)})({h.toFixed(2)}) dx = {shellCoeff.toFixed(2)}π dx
        </span>
      </div>
    </div>
  );
}

function CrossSectionInteractiveStage({ t, uid }: { t: number; uid: string }) {
  const x0 = 0.25 + t * 1.5;
  const side = VOLUME_CROSS_SECTION.side(x0);
  const area = VOLUME_CROSS_SECTION.area(x0);

  // 2D Base region
  const p2 = createPlotter(
    { xMin: -0.25, xMax: 2.3, yMin: -0.22, yMax: 1.25 },
    { left: 26, top: 14, width: 226, height: 148 }
  );

  // Isometric / Oblique 3D projection: (x, y, z) -> SVG (u, v)
  // x goes right-down, y goes back-right, z goes straight UP!
  const proj = (x: number, y: number, z: number) => ({
    u: 46 + x * 78 + y * 56,
    v: 138 + x * 10 - y * 24 - z * 78,
  });

  // Base curve on z = 0
  const basePts: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const x = (2 * i) / 48;
    const pt = proj(x, VOLUME_CROSS_SECTION.side(x), 0);
    basePts.push(`${i === 0 ? 'M' : 'L'} ${fmt(pt.u)} ${fmt(pt.v)}`);
  }
  const bEnd = proj(2, 0, 0);
  const bStart = proj(0, 0, 0);
  const baseFill = `${basePts.join(' ')} L ${fmt(bEnd.u)} ${fmt(bEnd.v)} L ${fmt(bStart.u)} ${fmt(bStart.v)} Z`;

  // Top ridge of the squares (y = 0, z = side(x)) and (y = side(x), z = side(x))
  const frontRidge: string[] = [];
  const backRidge: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const x = (2 * i) / 48;
    const s = VOLUME_CROSS_SECTION.side(x);
    const pf = proj(x, 0, s);
    const pb = proj(x, s, s);
    frontRidge.push(`${i === 0 ? 'M' : 'L'} ${fmt(pf.u)} ${fmt(pf.v)}`);
    backRidge.push(`${i === 0 ? 'M' : 'L'} ${fmt(pb.u)} ${fmt(pb.v)}`);
  }

  // Highlighted Square Cross-Section at x0 (with slight dx thickness)
  const dx = 0.08;
  const p00 = proj(x0, 0, 0);
  const p10 = proj(x0, side, 0);
  const p11 = proj(x0, side, side);
  const p01 = proj(x0, 0, side);

  const q00 = proj(x0 + dx, 0, 0);
  const q10 = proj(x0 + dx, side, 0);
  const q11 = proj(x0 + dx, side, side);
  const q01 = proj(x0 + dx, 0, side);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 2D Base */}
        <div className="bg-white border border-[#E5E5E0] rounded p-3">
          <div className="flex items-baseline justify-between text-[11px] mb-1.5">
            <span className="font-semibold text-[#141413]">Bidang Alas 2D · Sisi s(x) = 2x − x²</span>
            <span className="font-mono text-[#6B6A64] tabular-nums">x = {x0.toFixed(2)}</span>
          </div>
          <svg viewBox="0 0 274 176" className="w-full h-auto block" role="img" aria-label="Bidang alas 2D untuk metode penampang diketahui">
            <line x1={fmt(p2.px(-0.15))} y1={fmt(p2.py(0))} x2={fmt(p2.px(2.2))} y2={fmt(p2.py(0))} stroke="#8A8982" strokeWidth="1" />
            <line x1={fmt(p2.px(0))} y1={fmt(p2.py(-0.15))} x2={fmt(p2.px(0))} y2={fmt(p2.py(1.18))} stroke="#8A8982" strokeWidth="1" />
            <path d={buildRegionPathX(p2, VOLUME_CROSS_SECTION.side, () => 0, 0, 2, 48)} fill="#141413" fillOpacity="0.07" />
            <path d={buildFunctionPathX(p2, VOLUME_CROSS_SECTION.side, 0, 2, 48)} fill="none" stroke="#141413" strokeWidth="1.6" />
            <line x1={fmt(p2.px(x0))} y1={fmt(p2.py(0))} x2={fmt(p2.px(x0))} y2={fmt(p2.py(side))} stroke="#141413" strokeWidth="2.4" />
            <text x={fmt(p2.px(x0) + 8)} y={fmt(p2.py(side / 2) + 3)} fontSize="10" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
              s(x)
            </text>
            <text x={fmt(p2.px(1))} y={fmt(p2.py(0) + 14)} textAnchor="middle" fontSize="9" fill="#575652" fontFamily="Plus Jakarta Sans, sans-serif">
              Tidak diputar — persegi berdiri ⊥ alas
            </text>
          </svg>
        </div>

        {/* 3D Cross-Section Solid */}
        <div className="bg-white border border-[#E5E5E0] rounded p-3">
          <div className="flex items-baseline justify-between text-[11px] mb-1.5">
            <span className="font-semibold text-[#141413]">Penampang 3D · Persegi A(x) = s²</span>
            <span className="font-mono text-[#6B6A64] tabular-nums">s = {side.toFixed(2)}</span>
          </div>
          <svg viewBox="0 0 290 176" className="w-full h-auto block" role="img" aria-label="Ilustrasi 3D penampang persegi berdiri tegak lurus di atas bidang alas">
            <defs>
              <pattern id={`h3-${uid}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="5" stroke="#141413" strokeWidth="1" strokeOpacity="0.22" />
              </pattern>
            </defs>
            {/* 3D Axes */}
            <line x1={fmt(proj(0, 0, 0).u)} y1={fmt(proj(0, 0, 0).v)} x2={fmt(proj(2.25, 0, 0).u)} y2={fmt(proj(2.25, 0, 0).v)} stroke="#8A8982" strokeWidth="1" />
            <line x1={fmt(proj(0, 0, 0).u)} y1={fmt(proj(0, 0, 0).v)} x2={fmt(proj(0, 1.35, 0).u)} y2={fmt(proj(0, 1.35, 0).v)} stroke="#8A8982" strokeWidth="1" />
            <line x1={fmt(proj(0, 0, 0).u)} y1={fmt(proj(0, 0, 0).v)} x2={fmt(proj(0, 0, 1.25).u)} y2={fmt(proj(0, 0, 1.25).v)} stroke="#8A8982" strokeWidth="1" />
            <text x={fmt(proj(2.28, 0, 0).u)} y={fmt(proj(2.28, 0, 0).v + 3)} fontSize="9.5" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">x</text>
            <text x={fmt(proj(0, 1.4, 0).u)} y={fmt(proj(0, 1.4, 0).v + 3)} fontSize="9.5" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">y</text>
            <text x={fmt(proj(0, 0, 1.3).u - 10)} y={fmt(proj(0, 0, 1.3).v + 3)} fontSize="9.5" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">z</text>

            {/* Base region */}
            <path d={baseFill} fill="#141413" fillOpacity="0.06" stroke="#9B9A93" strokeWidth="1.1" />
            {/* Wireframe ridges of 3D solid */}
            <path d={backRidge.join(' ')} fill="none" stroke="#B5B4AD" strokeWidth="1" strokeDasharray="3 2" />
            <path d={frontRidge.join(' ')} fill="none" stroke="#8A8982" strokeWidth="1.15" />

            {/* Highlighted Square Slice with dx thickness */}
            {/* Top thin face */}
            <polygon
              points={`${fmt(p01.u)},${fmt(p01.v)} ${fmt(p11.u)},${fmt(p11.v)} ${fmt(q11.u)},${fmt(q11.v)} ${fmt(q01.u)},${fmt(q01.v)}`}
              fill="#DDDCD6"
              stroke="#141413"
              strokeWidth="1"
            />
            {/* Front face */}
            <polygon
              points={`${fmt(p00.u)},${fmt(p00.v)} ${fmt(p01.u)},${fmt(p01.v)} ${fmt(q01.u)},${fmt(q01.v)} ${fmt(q00.u)},${fmt(q00.v)}`}
              fill="#CFCec7"
              stroke="#141413"
              strokeWidth="1"
            />
            {/* Square face at x0 + dx */}
            <polygon
              points={`${fmt(q00.u)},${fmt(q00.v)} ${fmt(q10.u)},${fmt(q10.v)} ${fmt(q11.u)},${fmt(q11.v)} ${fmt(q01.u)},${fmt(q01.v)}`}
              fill="#FFFFFF"
              fillOpacity="0.92"
              stroke="#141413"
              strokeWidth="1.3"
            />
            <polygon
              points={`${fmt(q00.u)},${fmt(q00.v)} ${fmt(q10.u)},${fmt(q10.v)} ${fmt(q11.u)},${fmt(q11.v)} ${fmt(q01.u)},${fmt(q01.v)}`}
              fill={`url(#h3-${uid})`}
            />
            {/* Label A(x) = s^2 */}
            <text
              x={fmt((q00.u + q11.u) / 2)}
              y={fmt((q00.v + q11.v) / 2 + 3)}
              textAnchor="middle"
              fontSize="9.5"
              fill="#141413"
              fontWeight="600"
              fontStyle="italic"
              fontFamily="Georgia, serif"
            >
              s²
            </text>
          </svg>
        </div>
      </div>

      <div className="px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#575652]">
          Tidak diputar — tanpa faktor <span className="font-mono text-[#141413]">π</span> kecuali bentuk penampangnya lingkaran/setengah lingkaran.
        </span>
        <span className="font-mono text-[#141413] font-medium tabular-nums">
          dV = A(x) dx = ({side.toFixed(2)})² dx = {area.toFixed(2)} dx
        </span>
      </div>
    </div>
  );
}
