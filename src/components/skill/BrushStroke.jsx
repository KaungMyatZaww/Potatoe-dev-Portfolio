/**
 * One tapered ink stroke, drawn as inline SVG.
 *
 * A single filled wedge renders as a machined gradient bar: one smooth edge, no
 * grain. A bundle of constant-width strokes is no better — the strands end in
 * visible rounded steps, like a stack of bars.
 *
 * So each stroke is a *bundle of tapered slivers*. Every sliver lands at full
 * weight and comes to a point at its own x, at its own y, drifting slightly
 * downward as it goes. The heavy slivers stop early, so the mark is thick at
 * the start and thins steadily; the hairs run on past them at fractions of a
 * unit, so the tail breaks into separate strands. A fleck or two sits off the
 * body entirely, where a brush skips over the paper.
 *
 * The bundle is then displaced twice: once at a long wavelength, which makes
 * the silhouette wander and tear; once at a fine one, which nibbles the edge
 * the way paper drags on pigment. Vector edges are mathematical, and without
 * both passes the bundle still reads as a rule.
 *
 * Five hand-written bundles rather than one repeated silhouette: identical
 * rules five times over would read as a browser default.
 *
 * The draw-on cannot use `stroke-dasharray` — each sliver would animate on its
 * own and the bundle would fall apart mid-draw — so it is a `clip-path` wipe on
 * the whole SVG instead (see skill.scss).
 *
 * Presentational only: no title, no role, hidden from assistive tech.
 */

import { useId } from "react";

// A sliver from x0 to x1, starting at `y`, `t` units thick at the head, ending
// `drift` units lower, and tapering to a point. `bow` bows the sliver up
// (negative) or down (positive).
function sliver(x0, x1, y, t, bow, drift, o) {
  const head = y - t / 2;
  const foot = y + t / 2;
  const tip = y + drift;
  const mid = (x0 + x1) / 2;
  const shoulder = mid + (x1 - x0) * 0.24;

  return {
    d:
      `M ${x0} ${head} ` +
      `C ${mid} ${head + bow}, ${shoulder} ${tip - 0.35}, ${x1} ${tip} ` +
      `C ${shoulder} ${tip + 0.35}, ${mid} ${foot - bow + drift * 0.5}, ${x0} ${foot} Z`,
    o,
  };
}

const STROKES = [
  [
    sliver(0, 900, 13, 9, 1, 1.6, 0.34),
    sliver(0, 1030, 15.2, 3.4, 0.8, 1.2, 0.26),
    sliver(560, 1200, 16.4, 0.9, 0.3, 1, 0.22),
    sliver(700, 1120, 10.2, 0.6, -0.3, 0.8, 0.18),
    sliver(0, 640, 9.2, 1.3, -0.4, 1.4, 0.2),
    sliver(0, 560, 19, 1.1, 0.5, 1.2, 0.18),
    sliver(880, 960, 21.4, 1, 0.2, 0.6, 0.16),
  ],
  [
    sliver(0, 850, 13.2, 8.2, 0.9, 1.4, 0.32),
    sliver(0, 980, 15.4, 3.1, 0.7, 1.1, 0.24),
    sliver(520, 1180, 16.6, 0.8, 0.3, 0.9, 0.2),
    sliver(660, 1080, 10.6, 0.55, -0.3, 0.7, 0.16),
    sliver(0, 600, 9.6, 1.2, -0.35, 1.3, 0.18),
    sliver(0, 520, 19.2, 1, 0.45, 1.1, 0.16),
    sliver(820, 900, 21.2, 0.9, 0.2, 0.5, 0.14),
  ],
  [
    sliver(0, 800, 13.4, 7.4, 0.8, 1.2, 0.3),
    sliver(0, 930, 15.6, 2.8, 0.6, 1, 0.22),
    sliver(480, 1150, 16.8, 0.75, 0.25, 0.8, 0.18),
    sliver(620, 1040, 11, 0.5, -0.25, 0.6, 0.14),
    sliver(0, 560, 10, 1.1, -0.3, 1.1, 0.16),
    sliver(0, 480, 19.4, 0.9, 0.4, 1, 0.14),
    sliver(760, 840, 21, 0.8, 0.2, 0.4, 0.12),
  ],
  [
    sliver(0, 750, 13.6, 6.6, 0.7, 1, 0.28),
    sliver(0, 880, 15.8, 2.5, 0.5, 0.9, 0.2),
    sliver(440, 1120, 17, 0.7, 0.25, 0.7, 0.16),
    sliver(580, 1000, 11.4, 0.45, -0.25, 0.5, 0.12),
    sliver(0, 520, 10.4, 1, -0.3, 1, 0.14),
    sliver(0, 440, 19.6, 0.8, 0.35, 0.9, 0.12),
    sliver(700, 780, 20.8, 0.7, 0.2, 0.4, 0.1),
  ],
  [
    sliver(0, 700, 13.8, 5.8, 0.6, 0.9, 0.26),
    sliver(0, 830, 16, 2.2, 0.45, 0.8, 0.18),
    sliver(400, 1090, 17.2, 0.65, 0.2, 0.6, 0.14),
    sliver(540, 960, 11.8, 0.4, -0.2, 0.45, 0.1),
    sliver(0, 480, 10.8, 0.9, -0.25, 0.9, 0.12),
    sliver(0, 400, 19.8, 0.7, 0.3, 0.8, 0.1),
    sliver(640, 720, 20.6, 0.6, 0.2, 0.35, 0.09),
  ],
];

export default function BrushStroke({ index = 0 }) {
  const bundle = STROKES[index % STROKES.length];
  const grain = useId();

  return (
    <svg
      className="skill__stroke"
      viewBox="0 0 1200 28"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter
          id={grain}
          x="-2%"
          y="-40%"
          width="104%"
          height="180%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.09"
            numOctaves="2"
            seed={index * 17 + 3}
            result="warp"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="warp"
            scale="6"
            xChannelSelector="R"
            yChannelSelector="G"
            result="torn"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.06 0.85"
            numOctaves="1"
            seed={index * 23 + 11}
            result="nibble"
          />
          <feDisplacementMap
            in="torn"
            in2="nibble"
            scale="2.2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <g filter={`url(#${grain})`}>
        {bundle.map(({ d, o }) => (
          <path key={d} d={d} fill="currentColor" opacity={o} />
        ))}
      </g>
    </svg>
  );
}
