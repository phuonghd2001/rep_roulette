import chipContainer from '@/assets/chip-container.svg';

// Chip cược - dùng ảnh chip-container.svg (viền chấm poker) phủ lên nền màu
export default function Chip({
  label,
  color,
  size = '4vh',
  fontSize = '1.2vh',
  selected = false,
}: {
  label: string;
  color: string;
  size?: string;
  fontSize?: string;
  selected?: boolean;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-full flex items-center justify-center shrink-0 transition-transform"
      style={{
        width: size,
        height: size,
        background: color,
        boxShadow: selected
          ? '0 0 0 0.3vh #5fd8df, 0 0 1.2vh 0.15vh rgba(95,216,223,.8)'
          : '0 0.2vh 0.4vh rgba(0,0,0,.55)',
        transform: selected ? 'translateY(-0.4vh)' : 'none',
      }}
    >
      <img
        src={chipContainer}
        draggable={false}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
      <span
        className="relative z-10 font-bold text-white leading-none"
        style={{ fontSize, textShadow: '0 0.1vh 0.15vh rgba(0,0,0,.6)' }}
      >
        {label}
      </span>
    </div>
  );
}
