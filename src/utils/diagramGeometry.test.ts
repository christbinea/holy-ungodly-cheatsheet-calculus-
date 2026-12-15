import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARC_LENGTH,
  AREA_DX,
  AREA_DY,
  SURFACE_AREA,
  VOLUME_CROSS_SECTION,
  VOLUME_DISK,
  VOLUME_SHELL,
  VOLUME_WASHER,
  buildFunctionPathX,
  buildFunctionPathY,
  buildHorizontalEllipseHalf,
  buildHorizontalFrustumFrontBand,
  buildRegionPathX,
  buildRegionPathY,
  buildVerticalEllipseHalf,
  buildVerticalFrustumFrontBand,
  createPlotter,
} from './diagramGeometry';

test('createPlotter maps x left-to-right and y bottom-to-top accurately', () => {
  const p = createPlotter(
    { xMin: 0, xMax: 4, yMin: 0, yMax: 2 },
    { left: 20, top: 10, width: 200, height: 100 }
  );
  assert.equal(p.px(0), 20);
  assert.equal(p.px(4), 220);
  assert.equal(p.px(2), 120);
  assert.equal(p.py(0), 110);
  assert.equal(p.py(2), 10);
  assert.equal(p.py(1), 60);
});

test('4.1 Area (dx and dy) curves intersect exactly at domain endpoints and maintain strict ordering', () => {
  // dx: yTop = 2x, yBottom = x^2 on [0, 2]
  assert.equal(AREA_DX.yTop(AREA_DX.a), AREA_DX.yBottom(AREA_DX.a));
  assert.equal(AREA_DX.yTop(AREA_DX.b), AREA_DX.yBottom(AREA_DX.b));
  for (const x of [0.25, 0.5, 1, 1.5, 1.75]) {
    assert.ok(AREA_DX.yTop(x) > AREA_DX.yBottom(x), `expected yTop > yBottom at x=${x}`);
  }

  // dy: xRight = y + 1, xLeft = (y - 1)^2 on [0, 3]
  assert.equal(AREA_DY.xRight(AREA_DY.c), AREA_DY.xLeft(AREA_DY.c));
  assert.equal(AREA_DY.xRight(AREA_DY.d), AREA_DY.xLeft(AREA_DY.d));
  for (const y of [0.5, 1, 1.5, 2, 2.5]) {
    assert.ok(AREA_DY.xRight(y) > AREA_DY.xLeft(y), `expected xRight > xLeft at y=${y}`);
  }
});

test('4.2 Disk, Washer, Shell, and Cross-Section mathematical invariants hold', () => {
  // Disk has zero gap to axis (r = 0) and positive R on (0, 4]
  assert.equal(VOLUME_DISK.r(), 0);
  assert.equal(VOLUME_DISK.R(4), 2);

  // Washer has exact intersections at x=0 and x=4, and strictly R(x) > r(x) > 0 inside (0, 4)
  assert.equal(VOLUME_WASHER.R(0), VOLUME_WASHER.r(0));
  assert.equal(VOLUME_WASHER.R(4), VOLUME_WASHER.r(4));
  for (const x of [0.5, 1, 2, 3, 3.5]) {
    assert.ok(VOLUME_WASHER.r(x) > 0, `expected washer hole r > 0 at x=${x}`);
    assert.ok(VOLUME_WASHER.R(x) > VOLUME_WASHER.r(x), `expected R > r at x=${x}`);
  }

  // Shell: y = 2x - x^2 peaks at x = 1 with h = 1 and r = 1
  assert.equal(VOLUME_SHELL.h(0), 0);
  assert.equal(VOLUME_SHELL.h(1), 1);
  assert.equal(VOLUME_SHELL.h(2), 0);
  assert.equal(VOLUME_SHELL.r(1.2), 1.2);

  // Cross-Section: square area = side^2
  assert.equal(VOLUME_CROSS_SECTION.side(1), 1);
  assert.equal(VOLUME_CROSS_SECTION.area(1), 1);
  assert.equal(VOLUME_CROSS_SECTION.area(0.5), 0.75 * 0.75);
});

test('4.3 Arc Length and 4.4 Surface Area derivatives and ds/dx identities are exact', () => {
  // Arc length: y = (2/3) x^(3/2) => f'(x) = sqrt(x) => ds/dx = sqrt(1 + x)
  assert.ok(Math.abs(ARC_LENGTH.f(3) - 2 * Math.sqrt(3)) < 1e-10);
  assert.equal(ARC_LENGTH.df(4), 2);
  assert.equal(ARC_LENGTH.dsPerDx(3), 2);

  // Surface area: y = sqrt(x) => f'(x) = 1/(2 sqrt(x)) => r_x * ds/dx = sqrt(x + 1/4)
  for (const x of [1, 2, 3, 4]) {
    const lhs = SURFACE_AREA.radiusXAxis(x) * SURFACE_AREA.dsPerDx(x);
    const rhs = Math.sqrt(x + 0.25);
    assert.ok(Math.abs(lhs - rhs) < 1e-10, `expected r*ds/dx = sqrt(x+1/4) at x=${x}`);
  }
  assert.equal(SURFACE_AREA.radiusYAxis(2.5), 2.5);
});

test('SVG path builders emit finite, well-formed commands with zero NaN', () => {
  const plotter = createPlotter(
    { xMin: 0, xMax: 4, yMin: -2, yMax: 4 },
    { left: 20, top: 10, width: 200, height: 140 }
  );

  const paths = [
    buildFunctionPathX(plotter, VOLUME_DISK.R, 0, 4, 24),
    buildFunctionPathY(plotter, AREA_DY.xLeft, 0, 3, 24),
    buildRegionPathX(plotter, VOLUME_WASHER.R, VOLUME_WASHER.r, 0, 4, 24),
    buildRegionPathY(plotter, AREA_DY.xRight, AREA_DY.xLeft, 0, 3, 24),
    buildVerticalEllipseHalf(100, 70, 12, 40, 'front'),
    buildVerticalEllipseHalf(100, 70, 12, 40, 'back'),
    buildHorizontalEllipseHalf(100, 70, 40, 10, 'front'),
    buildHorizontalEllipseHalf(100, 70, 40, 10, 'back'),
    buildHorizontalFrustumFrontBand(80, 96, 70, 30, 34),
    buildVerticalFrustumFrontBand(100, 40, 90, 35, 35),
  ];

  for (const d of paths) {
    assert.ok(d.startsWith('M '), `path must start with M: ${d.slice(0, 20)}`);
    assert.ok(!d.includes('NaN'), `path must not contain NaN: ${d}`);
    assert.ok(!d.includes('Infinity'), `path must not contain Infinity: ${d}`);
  }
});
