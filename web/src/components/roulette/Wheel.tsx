import { WHEEL_ORDER, colorOf } from './data';

const SEG = 360 / WHEEL_ORDER.length; // góc mỗi ô
const CX = 100;
const CY = 100;
const R_OUT = 98; // bán kính ngoài
const R_TXT = 82; // bán kính đặt số

// màu ô trên vòng quay theo tone design
const FILL: Record<string, string> = {
  green: '#1f9d55',
  red: '#3f8f95', // số "đỏ" -> teal theo design
  black: '#1b2028',
};

const polar = (r: number, angleDeg: number) => {
  const a = ((angleDeg - 90) * Math.PI) / 180; // 0deg = đỉnh (12h)
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) };
};

const slicePath = (a0: number, a1: number) => {
  const p0 = polar(R_OUT, a0);
  const p1 = polar(R_OUT, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${CX},${CY} L${p0.x},${p0.y} A${R_OUT},${R_OUT} 0 ${large} 1 ${p1.x},${p1.y} Z`;
};

export default function Wheel({
  rotation,
  result,
  size = '79.07vh',
}: {
  rotation: number;
  result: number | null;
  size?: string;
}) {
  const winIdx = result != null ? WHEEL_ORDER.indexOf(result) : -1;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        style={{
          transform: `rotate(${rotation}deg)`,
          transformOrigin: '50% 50%',
          transition: 'transform 5s cubic-bezier(0.12, 0.75, 0.25, 1)',
          filter: 'drop-shadow(0 0 1vh rgba(0,0,0,.6))',
        }}
      >
        {/* viền ngoài */}
        <circle cx={CX} cy={CY} r={R_OUT + 1} fill="#0b1016" />
        {WHEEL_ORDER.map((n, i) => {
          const a0 = i * SEG;
          const a1 = (i + 1) * SEG;
          const mid = a0 + SEG / 2;
          const tp = polar(R_TXT, mid);
          return (
            <g key={i}>
              <path
                d={slicePath(a0, a1)}
                fill={FILL[colorOf(n)]}
                stroke="#0b1016"
                strokeWidth={0.6}
              />
              <text
                x={tp.x}
                y={tp.y}
                fill="#ffffff"
                fontSize={7}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="central"
                transform={`rotate(${mid} ${tp.x} ${tp.y})`}
              >
                {n}
              </text>
            </g>
          );
        })}

        {/* ô trúng: viền cam nổi lên trên */}
        {winIdx >= 0 && (
          <path
            d={slicePath(winIdx * SEG, (winIdx + 1) * SEG)}
            fill="none"
            stroke="#DE851D"
            strokeWidth={2.6}
            style={{ filter: 'drop-shadow(0 0 0.6vh #DE851D)' }}
          />
        )}

        {/* hub trung tâm */}
        <circle cx={CX} cy={CY} r={34} fill="#0f1727" stroke="#5fd8df" strokeWidth={1.2} />
        <circle cx={CX} cy={CY} r={26} fill="none" stroke="#5fd8df" strokeWidth={0.5} opacity={0.4} />
      </svg>
    </div>
  );
}
