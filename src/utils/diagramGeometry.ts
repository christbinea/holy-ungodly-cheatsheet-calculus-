/**
 * Pure analytical geometry & SVG path builders for Bagian 04 diagrams.
 * Every curve, intersection, slice rectangle, tangent triangle, and 3D ellipse
 * is computed from exact calculus functions rather than hand-guessed coordinates.
 */

export interface PlotBounds {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export interface ViewportRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Plotter {
  px: (x: number) => number;
  py: (y: number) => number;
  dxPx: (dx: number) => number;
  dyPx: (dy: number) => number;
  bounds: PlotBounds;
  rect: ViewportRect;
}

export function fmt(n: number): string {
  if (!Number.isFinite(n)) {
    throw new Error(`Non-finite SVG coordinate: ${n}`);
  }
  const rounded = Math.round(n * 100) / 100;
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

export function createPlotter(bounds: PlotBounds, rect: ViewportRect): Plotter {
  const xSpan = bounds.xMax - bounds.xMin;
  const ySpan = bounds.yMax - bounds.yMin;
  if (xSpan <= 0 || ySpan <= 0) {
    throw new Error('PlotBounds must have strictly positive xSpan and ySpan');
  }

  return {
    bounds,
    rect,
    px: (x: number) => rect.left + ((x - bounds.xMin) / xSpan) * rect.width,
    py: (y: number) => rect.top + ((bounds.yMax - y) / ySpan) * rect.height,
    dxPx: (dx: number) => (dx / xSpan) * rect.width,
    dyPx: (dy: number) => (dy / ySpan) * rect.height,
  };
}

/** Sample y = f(x) over [x0, x1] into an SVG polyline path */
export function buildFunctionPathX(
  plotter: Plotter,
  fn: (x: number) => number,
  x0: number,
  x1: number,
  steps = 64
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = x0 + (x1 - x0) * t;
    const y = fn(x);
    pts.push(`${i === 0 ? 'M' : 'L'} ${fmt(plotter.px(x))} ${fmt(plotter.py(y))}`);
  }
  return pts.join(' ');
}

/** Sample x = g(y) over [y0, y1] into an SVG polyline path */
export function buildFunctionPathY(
  plotter: Plotter,
  fn: (y: number) => number,
  y0: number,
  y1: number,
  steps = 64
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = y0 + (y1 - y0) * t;
    const x = fn(y);
    pts.push(`${i === 0 ? 'M' : 'L'} ${fmt(plotter.px(x))} ${fmt(plotter.py(y))}`);
  }
  return pts.join(' ');
}

/** Shaded closed region between yTop(x) and yBottom(x) over [x0, x1] */
export function buildRegionPathX(
  plotter: Plotter,
  yTop: (x: number) => number,
  yBottom: (x: number) => number,
  x0: number,
  x1: number,
  steps = 64
): string {
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    parts.push(`${i === 0 ? 'M' : 'L'} ${fmt(plotter.px(x))} ${fmt(plotter.py(yTop(x)))}`);
  }
  for (let i = steps; i >= 0; i--) {
    const x = x0 + ((x1 - x0) * i) / steps;
    parts.push(`L ${fmt(plotter.px(x))} ${fmt(plotter.py(yBottom(x)))}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

/** Shaded closed region between xRight(y) and xLeft(y) over [y0, y1] */
export function buildRegionPathY(
  plotter: Plotter,
  xRight: (y: number) => number,
  xLeft: (y: number) => number,
  y0: number,
  y1: number,
  steps = 64
): string {
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const y = y0 + ((y1 - y0) * i) / steps;
    parts.push(`${i === 0 ? 'M' : 'L'} ${fmt(plotter.px(xRight(y)))} ${fmt(plotter.py(y))}`);
  }
  for (let i = steps; i >= 0; i--) {
    const y = y0 + ((y1 - y0) * i) / steps;
    parts.push(`L ${fmt(plotter.px(xLeft(y)))} ${fmt(plotter.py(y))}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

/**
 * Half-ellipse SVG arc for 3D solids of revolution around a horizontal axis (x-axis).
 * Center (cx, cy), horizontal semi-axis rx (foreshortening), vertical semi-axis ry (radius).
 */
export function buildVerticalEllipseHalf(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  side: 'front' | 'back'
): string {
  const safeRx = Math.max(0.5, rx);
  const safeRy = Math.max(0.5, ry);
  const topY = cy - safeRy;
  const botY = cy + safeRy;
  // Front half bows to the right (+rx); back half bows to the left (-rx)
  const sweep = side === 'front' ? 1 : 0;
  return `M ${fmt(cx)} ${fmt(topY)} A ${fmt(safeRx)} ${fmt(safeRy)} 0 0 ${sweep} ${fmt(cx)} ${fmt(botY)}`;
}

/**
 * Half-ellipse SVG arc for 3D solids of revolution around a vertical axis (y-axis).
 * Center (cx, cy), horizontal semi-axis rx (radius), vertical semi-axis ry (foreshortening).
 */
export function buildHorizontalEllipseHalf(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  side: 'front' | 'back'
): string {
  const safeRx = Math.max(0.5, rx);
  const safeRy = Math.max(0.5, ry);
  const leftX = cx - safeRx;
  const rightX = cx + safeRx;
  // Front half bows downward (+ry); back half bows upward (-ry)
  const sweep = side === 'front' ? 0 : 1;
  return `M ${fmt(leftX)} ${fmt(cy)} A ${fmt(safeRx)} ${fmt(safeRy)} 0 0 ${sweep} ${fmt(rightX)} ${fmt(cy)}`;
}

/**
 * Build the lateral 3D band path between two vertical ellipses at xLeft and xRight
 * (used for Disk rim, Washer outer rim, and Surface Area frustum around x-axis).
 */
export function buildHorizontalFrustumFrontBand(
  cx1: number,
  cx2: number,
  cy: number,
  r1: number,
  r2: number,
  foreshortenRatio = 0.28
): string {
  const rx1 = Math.max(1, r1 * foreshortenRatio);
  const rx2 = Math.max(1, r2 * foreshortenRatio);
  // Top edge from cx1 to cx2 -> front arc down at cx2 -> bottom edge back to cx1 -> front arc up at cx1
  return [
    `M ${fmt(cx1)} ${fmt(cy - r1)}`,
    `L ${fmt(cx2)} ${fmt(cy - r2)}`,
    `A ${fmt(rx2)} ${fmt(r2)} 0 0 1 ${fmt(cx2)} ${fmt(cy + r2)}`,
    `L ${fmt(cx1)} ${fmt(cy + r1)}`,
    `A ${fmt(rx1)} ${fmt(r1)} 0 0 0 ${fmt(cx1)} ${fmt(cy - r1)}`,
    'Z',
  ].join(' ');
}

/**
 * Build the lateral 3D band path between two horizontal ellipses at yBottom and yTop
 * (used for Shell cylinder wall and Surface Area frustum around y-axis).
 */
export function buildVerticalFrustumFrontBand(
  cx: number,
  cyTop: number,
  cyBot: number,
  rTop: number,
  rBot: number,
  foreshortenRatio = 0.24
): string {
  const ryTop = Math.max(1, rTop * foreshortenRatio);
  const ryBot = Math.max(1, rBot * foreshortenRatio);
  return [
    `M ${fmt(cx - rTop)} ${fmt(cyTop)}`,
    `A ${fmt(rTop)} ${fmt(ryTop)} 0 0 0 ${fmt(cx + rTop)} ${fmt(cyTop)}`,
    `L ${fmt(cx + rBot)} ${fmt(cyBot)}`,
    `A ${fmt(rBot)} ${fmt(ryBot)} 0 0 1 ${fmt(cx - rBot)} ${fmt(cyBot)}`,
    'Z',
  ].join(' ');
}

// ============================================================================
// Exact Canonical Functions for Bagian 04 Topics (100% consistent with examples)
// ============================================================================

/** 4.1 Area (dx): y_atas = 2x, y_bawah = x^2 on [0, 2] */
export const AREA_DX = {
  a: 0,
  b: 2,
  yTop: (x: number) => 2 * x,
  yBottom: (x: number) => x * x,
  intersections: [
    { x: 0, y: 0 },
    { x: 2, y: 4 },
  ],
} as const;

/** 4.1 Area (dy): x_kanan = y + 1, x_kiri = (y - 1)^2 on [0, 3] */
export const AREA_DY = {
  c: 0,
  d: 3,
  xRight: (y: number) => y + 1,
  xLeft: (y: number) => (y - 1) * (y - 1),
  intersections: [
    { x: 1, y: 0 },
    { x: 4, y: 3 },
  ],
} as const;

/** 4.2 Disk: y = sqrt(x) on [0, 4], rotated around x-axis (y = 0) */
export const VOLUME_DISK = {
  a: 0,
  b: 4,
  R: (x: number) => Math.sqrt(Math.max(0, x)),
  r: () => 0,
} as const;

/** 4.2 Washer: y_luar = sqrt(x), y_dalam = x/2 on [0, 4], rotated around x-axis */
export const VOLUME_WASHER = {
  a: 0,
  b: 4,
  R: (x: number) => Math.sqrt(Math.max(0, x)),
  r: (x: number) => 0.5 * x,
  intersections: [
    { x: 0, y: 0 },
    { x: 4, y: 2 },
  ],
} as const;

/** 4.2 Shell: y = 2x - x^2 on [0, 2], rotated around y-axis (x = 0) */
export const VOLUME_SHELL = {
  a: 0,
  b: 2,
  r: (x: number) => x,
  h: (x: number) => Math.max(0, 2 * x - x * x),
} as const;

/** 4.2 Cross-Section: square perpendicular to x-axis on base y = 2x - x^2, [0, 2] */
export const VOLUME_CROSS_SECTION = {
  a: 0,
  b: 2,
  side: (x: number) => Math.max(0, 2 * x - x * x),
  area: (x: number) => {
    const s = Math.max(0, 2 * x - x * x);
    return s * s;
  },
} as const;

/** 4.3 Arc Length: y = (2/3) * x^(3/2) on [0, 3] */
export const ARC_LENGTH = {
  a: 0,
  b: 3,
  f: (x: number) => (2 / 3) * Math.pow(Math.max(0, x), 1.5),
  df: (x: number) => Math.sqrt(Math.max(0, x)),
  dsPerDx: (x: number) => Math.sqrt(1 + Math.max(0, x)),
} as const;

/** 4.4 Surface Area: y = sqrt(x) on [1, 4] */
export const SURFACE_AREA = {
  a: 1,
  b: 4,
  f: (x: number) => Math.sqrt(Math.max(0, x)),
  df: (x: number) => 1 / (2 * Math.sqrt(Math.max(1e-6, x))),
  dsPerDx: (x: number) => Math.sqrt(1 + 1 / (4 * Math.max(1e-6, x))),
  radiusXAxis: (x: number) => Math.sqrt(Math.max(0, x)),
  radiusYAxis: (x: number) => x,
} as const;
