// The CPM mark redrawn as vectors: four parallel blue strokes per letter, and the gold circuit traces
// that run out of the C. `animate` draws the traces in once, like a board powering up.
const C = [
  'M431,148 A230 230 0 1 0 431,432',
  'M403,171 A194 194 0 1 0 403,409',
  'M375,193 A158 158 0 1 0 375,387',
  'M346,215 A122 122 0 1 0 346,365',
];
const P = [
  'M520,520 V60 H650 A150 150 0 0 1 650,360 H520',
  'M556,520 V96 H650 A114 114 0 0 1 650,324 H556',
  'M592,520 V132 H650 A78 78 0 0 1 650,288 H592',
  'M628,520 V168 H650 A42 42 0 0 1 650,252 H628',
];
const M = [
  'M830,520 L830,60 L1020,270 L1210,60 L1210,520',
  'M866,520 L866,153 L1020,324 L1174,153 L1174,520',
  'M902,520 L902,247 L1020,377 L1138,247 L1138,520',
  'M938,520 L938,340 L1020,431 L1102,340 L1102,520',
];
const TRACES = [
  'M150,690 V610 L178,580 V250 A72 72 0 0 1 322,250 V580 L350,610 V690',
  'M212,650 V250 A38 38 0 0 1 288,250 V640',
  'M250,232 V710',
];
const PINS = [[150, 690], [350, 690], [212, 650], [288, 640], [250, 710]];

export default function Logo({ animate = false, title = 'Comet Pocket Machinery', className = '' }) {
  return (
    <svg className={`logo ${animate ? 'logo-animate' : ''} ${className}`.trim()} viewBox="0 0 1230 740" role="img" aria-label={title}>
      <g className="logo-letters" fill="none" strokeWidth="18" strokeLinejoin="miter">
        {[...C, ...P, ...M].map(d => <path key={d} d={d} />)}
      </g>
      <g className="logo-traces" fill="none" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
        {TRACES.map((d, i) => <path key={d} d={d} pathLength="1" style={{ '--i': i }} />)}
      </g>
      <g className="logo-pins">
        {PINS.map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="15" style={{ '--i': i }} />)}
      </g>
    </svg>
  );
}
