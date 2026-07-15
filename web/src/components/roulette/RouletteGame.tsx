import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type CSSProperties,
} from 'react';
import { fetchNui } from '@/ultis/fetchNui';
import { useNuiEvent } from '@/ultis/useNuiEvent';
import Wheel from './Wheel';
import Chip from './Chip';
import arrow from '@/assets/arrow.svg';
import {
  CHIPS,
  ROW_TOP,
  ROW_MID,
  ROW_BOT,
  WHEEL_ORDER,
  colorOf,
  cellCovers,
  formatShort,
  formatDots,
  type ChipDef,
} from './data';
import walletIcon from '@/assets/wallet.svg';

type Phase = 'betting' | 'spinning' | 'result';

interface BetEntry {
  label: string; // nhãn hiển thị trong bet log
  amount: number;
  color: string;
  chipLabel: string;
}

const ROUND_TIME = 60; // 1 phút / vòng
const SPIN_MS = 5000; // khớp transition trong Wheel
const POT_MAX = 1_000_000_000; // mốc "đầy" của total bet (progress = 100%)

const CUSTOM_CHIP_COLOR = '#111827'; // chip custom (đen) khi không chọn chip value

export default function RouletteGame({ userData }: { userData: any }) {
  const maxMoney = Number(userData?.coins) || 0;

  const [phase, setPhase] = useState<Phase>('betting');
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME);
  const [selectedChipId, setSelectedChipId] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState(1000);
  const [bets, setBets] = useState<Record<string, BetEntry>>({});
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<number | null>(null);
  const [serverTotal, setServerTotal] = useState(0); // tổng cược của server khác (FiveM gửi qua setTotalBet)

  const spinTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resultTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const canBet = phase === 'betting';
  const myTotal = Object.values(bets).reduce((s, b) => s + b.amount, 0);

  // ---------------- NUI events (điều khiển từ server) ----------------
  useNuiEvent<number>('setTotalBet', (v) => setServerTotal(v));
  // server có thể ép kết quả: { number }
  useNuiEvent<{ number: number }>('roundResult', (d) => {
    if (typeof d?.number === 'number') startSpin(d.number);
  });

  // ---------------- Đếm ngược & tự quay ----------------
  useEffect(() => {
    if (phase !== 'betting') return;
    if (timeLeft <= 0) {
      startSpin();
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timeLeft]);

  useEffect(() => {
    return () => {
      if (spinTimer.current) clearTimeout(spinTimer.current);
      if (resultTimer.current) clearTimeout(resultTimer.current);
    };
  }, []);

  // ---------------- Bắt đầu quay ----------------
  const startSpin = (forced?: number) => {
    if (phase === 'spinning') return;
    setPhase('spinning');

    const idx =
      forced != null
        ? Math.max(0, WHEEL_ORDER.indexOf(forced))
        : Math.floor(Math.random() * WHEEL_ORDER.length);
    const winNum = WHEEL_ORDER[idx];
    const seg = 360 / WHEEL_ORDER.length;
    const spins = 6;

    setRotation((prev) => {
      const base = Math.ceil(prev / 360) * 360;
      // mũi tên ở giữa hướng 3 giờ (90°) -> đưa tâm ô trúng về 90°
      return base + spins * 360 + 90 - (idx * seg + seg / 2);
    });

    spinTimer.current = setTimeout(() => {
      setResult(winNum);
      setPhase('result');
      fetchNui('roundEnded', { number: winNum }).catch(() => {});

      // reset vòng mới sau khi hiển thị kết quả
      resultTimer.current = setTimeout(() => {
        setBets({});
        setResult(null);
        setTimeLeft(ROUND_TIME);
        setPhase('betting');
      }, 5000);
    }, SPIN_MS + 200);
  };

  // ---------------- Đặt / gỡ cược ----------------
  const placeBet = (cellId: string, label: string) => {
    if (!canBet) return;

    setBets((prev) => {
      const next = { ...prev };
      if (next[cellId]) {
        // click lần 2 -> xóa chip
        delete next[cellId];
        fetchNui('removeBet', { cell: cellId }).catch(() => {});
        return next;
      }
      const chip: ChipDef | undefined = selectedChipId
        ? CHIPS.find((c) => c.id === selectedChipId)
        : undefined;
      const amount = chip ? chip.value : betAmount;
      if (amount <= 0) return next;

      next[cellId] = {
        label,
        amount,
        color: chip ? chip.color : CUSTOM_CHIP_COLOR,
        chipLabel: formatShort(amount),
      };
      fetchNui('placeBet', { cell: cellId, amount }).catch(() => {});
      return next;
    });
  };

  // ---------------- Bet amount quick buttons ----------------
  const setAmountSafe = (v: number) =>
    setBetAmount(Math.max(1000, Math.min(maxMoney || v, Math.floor(v))));

  const timeStr = `${String(Math.floor(timeLeft / 60)).padStart(2, '0')}:${String(
    timeLeft % 60,
  ).padStart(2, '0')}`;

  const isActive = (cellId: string) =>
    phase === 'result' && result != null && cellCovers(cellId, result);

  // Lấy class style của ô cược theo cellId (dùng cho bet log)
  const cellClass = (cellId: string): string => {
    if (cellId === 'n0') return 'rl-green';
    if (cellId.startsWith('n'))
      return colorOf(Number(cellId.slice(1))) === 'red'
        ? 'rl-teal'
        : 'rl-number-dark';
    if (cellId === 'red') return 'rl-teal';
    return 'rl-outside';
  };

  // ---------------- Sub renders ----------------
  const ChipOverlay = ({ bet }: { bet: BetEntry }) => (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
      <Chip
        label={bet.chipLabel}
        color={bet.color}
        size="3.2vh"
        fontSize="1vh"
      />
    </div>
  );

  const NumberCell = ({ n }: { n: number }) => {
    const c = colorOf(n);
    const cls = c === 'red' ? 'rl-teal' : 'rl-number-dark';
    const bet = bets['n' + n];
    return (
      <button
        onClick={() => placeBet('n' + n, String(n))}
        className={`relative w-[5.74vh] h-[5.74vh] flex items-center justify-center text-white font-semibold ${cls} ${
          isActive('n' + n) ? 'rl-active' : ''
        } ${canBet ? 'cursor-pointer hover:brightness-125' : 'cursor-default'}`}
        style={{ fontSize: '1.6vh' }}
      >
        <span className={bet ? 'opacity-25' : ''}>{n}</span>
        {bet && <ChipOverlay bet={bet} />}
      </button>
    );
  };

  const OutsideCell = ({
    id,
    label,
    className = '',
    style,
    variant = 'rl-outside',
  }: {
    id: string;
    label: ReactNode;
    className?: string;
    style?: CSSProperties;
    variant?: string;
  }) => {
    const bet = bets[id];
    return (
      <button
        onClick={() => placeBet(id, typeof label === 'string' ? label : id)}
        style={style}
        className={`relative flex items-center justify-center text-white font-semibold ${variant} ${
          isActive(id) ? 'rl-active' : ''
        } ${canBet ? 'cursor-pointer hover:brightness-125' : 'cursor-default'} ${className}`}
      >
        <span className={bet ? 'opacity-25' : ''}>{label}</span>
        {bet && <ChipOverlay bet={bet} />}
      </button>
    );
  };

  const Dot = () => (
    <span className="inline-block w-[0.7vh] h-[0.7vh] rounded-full bg-[#5fd8df] mr-[0.8vh]" />
  );

  return (
    <div
      className="absolute left-0 w-full flex justify-between items-center gap-[1.6vh]"
      style={{ top: '8vh', height: 'calc(100vh - 9vh)' }}
    >
      {/* ============ CỘT TRÁI: nửa vòng quay + timer + total bet ============ */}
      <div
        className="relative shrink-0 h-full overflow-hidden"
        style={{ width: '40vh' }}
      >
        {/* Vòng quay 854px - hiện nửa vòng phải, tâm sát trái */}
        <div
          className="absolute top-1/2 -translate-y-1/2"
          style={{ left: '-39.535vh' }}
        >
          <Wheel rotation={rotation} result={result} size="79.07vh" />
        </div>

        {/* Mũi tên ở giữa vòng, hướng sang phải (3 giờ) */}
        <img
          src={arrow}
          draggable={false}
          className="absolute left-[7vh] top-1/2 -translate-y-1/2 z-20 pointer-events-none"
          style={{
            width: '7vh',
            filter: 'drop-shadow(0 0 0.5vh rgba(222,133,29,.8))',
          }}
        />

        {/* timer góc trên phải - progress teal giảm dần thành xám */}
        <div
          className="absolute top-0 right-0 z-10 rounded-full flex flex-col items-center justify-center"
          style={{
            width: '13vh',
            height: '13vh',
            boxShadow: '0 0 2vh rgba(95,216,223,.35)',
            background: 'rgba(9,16,23,.85)',
          }}
        >
          {/* vòng progress - start ở 12h, teal giảm từ phải về trái */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full"
            style={{ transform: 'rotate(90deg) scaleX(-1)' }}
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#3a4250"
              strokeWidth="5"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#5fd8df"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 45}
              strokeDashoffset={
                2 * Math.PI * 45 * (1 - Math.max(0, timeLeft) / ROUND_TIME)
              }
              style={{
                transition: 'stroke-dashoffset 1s linear',
                filter: 'drop-shadow(0 0 0.4vh rgba(95,216,223,.7))',
              }}
            />
          </svg>

          <span
            className="relative z-10 text-white/60"
            style={{ fontSize: '0.85vh', letterSpacing: '0.05vh' }}
          >
            NEXT ROUND IN:
          </span>
          <span
            className="relative z-10 text-white font-bold"
            style={{ fontSize: '2.6vh' }}
          >
            {timeStr}
          </span>
        </div>

        {/* total bet góc dưới phải - progress chạy 0-100% theo số tiền */}
        <div
          className="absolute bottom-0 right-0 z-10 rounded-full flex flex-col items-center justify-center"
          style={{
            width: '14vh',
            height: '14vh',
            boxShadow: '0 0 2vh rgba(95,216,223,.35)',
            background: 'rgba(9,16,23,.85)',
          }}
        >
          {/* vòng progress */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full -rotate-90"
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#3a4250"
              strokeWidth="5"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#5fd8df"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 45}
              strokeDashoffset={
                2 *
                Math.PI *
                45 *
                (1 - Math.min(1, (serverTotal + myTotal) / POT_MAX))
              }
              style={{
                transition: 'stroke-dashoffset 0.6s ease-out',
                filter: 'drop-shadow(0 0 0.4vh rgba(95,216,223,.7))',
              }}
            />
          </svg>

          <span
            className="relative z-10 text-white/60"
            style={{ fontSize: '1vh' }}
          >
            TOTAL BET
          </span>
          <span
            className="relative z-10 text-white font-bold"
            style={{ fontSize: '2.4vh' }}
          >
            {formatShort(serverTotal + myTotal)}
          </span>
        </div>
      </div>

      {/* ============ Khu vực giữa: mỗi cục 1 background riêng (không nền ngoài) ============ */}
      <div
        className="flex gap-[1.6vh] gap-[3.3vh] shrink-0 mx-auto"
        style={{ height: '69.07vh' }}
      >
        {/* --- Cột trái: bàn cược + bet/chip (căn xuống cuối), rộng 1072px --- */}
        <div
          className="flex flex-col justify-end gap-[3.3vh] shrink-0"
          style={{ width: '99.26vh' }}
        >
          {/* --- Bàn cược --- */}
          <div className="rl-panel rounded-[1.2vh] p-[1.6vh] w-full">
            <div
              className="flex items-center text-white/80"
              style={{ fontSize: '1.2vh' }}
            >
              <Dot /> BOX
            </div>

            <div className="mt-[1.2vh] flex flex-col gap-[0.6vh]">
              {/* Ô 0 chỉ cao bằng 3 dòng số */}
              <div className="flex gap-[0.6vh]">
                {/* Ô 0 (xanh) */}
                <button
                  onClick={() => placeBet('n0', '0')}
                  className={`relative rl-green flex items-center justify-center text-white font-bold ${
                    isActive('n0') ? 'rl-active' : ''
                  } ${canBet ? 'cursor-pointer hover:brightness-125' : 'cursor-default'}`}
                  style={{ width: '5.74vh', fontSize: '2vh' }}
                >
                  <span className={bets['n0'] ? 'opacity-25' : ''}>0</span>
                  {bets['n0'] && <ChipOverlay bet={bets['n0']} />}
                </button>

                <div className="flex-1 flex flex-col gap-[0.6vh] min-w-0">
                  {/* 3 hàng số + cột 2 to 1 */}
                  {[
                    { row: ROW_TOP, id: '2to1-top' },
                    { row: ROW_MID, id: '2to1-mid' },
                    { row: ROW_BOT, id: '2to1-bot' },
                  ].map(({ row, id }) => (
                    <div
                      key={id}
                      className="grid gap-[0.6vh]"
                      style={{
                        gridTemplateColumns: 'repeat(12, 5.74vh) 1fr',
                      }}
                    >
                      {row.map((n) => (
                        <NumberCell key={n} n={n} />
                      ))}
                      <OutsideCell
                        id={id}
                        label="2 to 1"
                        className="h-[5.74vh]"
                        style={{ fontSize: '1.1vh' }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Dozens + cược ngoài, chừa chỗ ô 0 để thẳng cột số */}
              <div
                className="flex flex-col gap-[0.6vh]"
                style={{ paddingLeft: '6.34vh' }}
              >
                {/* Dãy tá (dozens) */}
                <div
                  className="grid gap-[0.6vh]"
                  style={{ gridTemplateColumns: 'repeat(12, 5.74vh) 1fr' }}
                >
                  {[
                    { id: '1-12', label: '1 - 12' },
                    { id: '13-24', label: '13 - 24' },
                    { id: '25-36', label: '25 - 36' },
                  ].map((d) => (
                    <OutsideCell
                      key={d.id}
                      id={d.id}
                      label={d.label}
                      className="h-[5.74vh]"
                      style={{ gridColumn: 'span 4', fontSize: '1.2vh' }}
                    />
                  ))}
                </div>

                {/* Hàng cược ngoài */}
                <div
                  className="grid gap-[0.6vh]"
                  style={{ gridTemplateColumns: 'repeat(12, 5.74vh) 1fr' }}
                >
                  <OutsideCell
                    id="1-18"
                    label="1 - 18"
                    className="h-[5.74vh]"
                    style={{ gridColumn: 'span 2', fontSize: '1.2vh' }}
                  />
                  <OutsideCell
                    id="even"
                    label="EVEN"
                    className="h-[5.74vh]"
                    style={{ gridColumn: 'span 2', fontSize: '1.2vh' }}
                  />
                  <OutsideCell
                    id="red"
                    label=""
                    variant="rl-teal"
                    className="h-[5.74vh]"
                    style={{ gridColumn: 'span 2' }}
                  />
                  <OutsideCell
                    id="black"
                    label=""
                    variant="rl-outside"
                    className="h-[5.74vh]"
                    style={{ gridColumn: 'span 2' }}
                  />
                  <OutsideCell
                    id="odd"
                    label="ODD"
                    className="h-[5.74vh]"
                    style={{ gridColumn: 'span 2', fontSize: '1.2vh' }}
                  />
                  <OutsideCell
                    id="19-36"
                    label="19 - 36"
                    className="h-[5.74vh]"
                    style={{ gridColumn: 'span 2', fontSize: '1.2vh' }}
                  />
                </div>
              </div>
            </div>

            {!canBet && (
              <div
                className="mt-[1.2vh] text-center text-[#de851d] font-semibold"
                style={{ fontSize: '1.1vh' }}
              >
                {phase === 'spinning'
                  ? 'ĐANG QUAY - KHÔNG THỂ CƯỢC'
                  : 'ĐÃ CÓ KẾT QUẢ'}
              </div>
            )}
          </div>

          {/* --- Bet amount + Chip value (chung 1 nền, đẩy xuống cuối) --- */}
          <div className="rl-panel rounded-[1.2vh] p-[1.6vh] flex justify-between w-full">
            {/* Bet amount */}
            <div className="w-[48.3vh] min-w-0">
              <div
                className="flex items-center text-white/80"
                style={{ fontSize: '1.2vh' }}
              >
                <Dot /> BET AMOUNT:
              </div>
              <div
                className="mt-[1.2vh] flex items-center justify-between rounded-[0.6vh] px-[1.2vh] bg-[#0b1119] border border-[#5fd8df]/20"
                style={{ height: '4.4vh' }}
              >
                <input
                  value={`$ ${formatDots(betAmount)}`}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '');
                    setBetAmount(
                      Math.min(maxMoney || Infinity, Number(digits) || 0),
                    );
                  }}
                  className="bg-transparent outline-none text-white font-semibold w-full"
                  style={{ fontSize: '1.6vh' }}
                />
                <img
                  src={walletIcon}
                  alt="Wallet"
                  className="w-[2.4vh] h-[2.4vh]"
                />
              </div>
              <div className="mt-[1.2vh] grid grid-cols-4 gap-[0.8vh]">
                <button className="rl-qbtn" onClick={() => setBetAmount(1000)}>
                  Min (1k)
                </button>
                <button
                  className="rl-qbtn-active"
                  onClick={() => setAmountSafe(betAmount / 2)}
                >
                  1/2
                </button>
                <button
                  className="rl-qbtn"
                  onClick={() => setAmountSafe(betAmount * 2)}
                >
                  x2
                </button>
                <button
                  className="rl-qbtn"
                  onClick={() => setBetAmount(maxMoney || betAmount)}
                >
                  Max
                </button>
              </div>
            </div>

            {/* Chip value */}
            <div className="shrink-0" style={{ width: '34vh' }}>
              <div
                className="flex items-center text-white/80"
                style={{ fontSize: '1.2vh' }}
              >
                <Dot /> CHIP VALUE:
              </div>
              <div className="mt-[1.4vh] grid grid-cols-5 gap-x-[1vh] gap-y-[1.4vh] justify-items-center">
                {CHIPS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() =>
                      setSelectedChipId((prev) => (prev === c.id ? null : c.id))
                    }
                    className="cursor-pointer"
                  >
                    <Chip
                      label={c.label}
                      color={c.color}
                      size="4.6vh"
                      fontSize="1.2vh"
                      selected={selectedChipId === c.id}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* đóng cột trái */}

        {/* --- Cột phải: BET LOG (256px) --- */}
        <div
          className="rl-panel rounded-[1.2vh] p-[1.6vh] flex flex-col shrink-0"
          style={{ width: '23.7vh' }}
        >
          <div
            className="flex items-center text-white/80"
            style={{ fontSize: '1.2vh' }}
          >
            <Dot /> BET LOG:
          </div>
          <div className="mt-[1.4vh] flex flex-col gap-[0.9vh] overflow-y-auto ansrollbar flex-1">
            {Object.entries(bets).length === 0 && (
              <span
                className="text-white/30 text-center mt-[2vh]"
                style={{ fontSize: '1.1vh' }}
              >
                Chưa có cược
              </span>
            )}
            {Object.entries(bets).map(([id, b]) => (
              <div key={id} className="flex items-center gap-[1vh]">
                <div
                  className={`flex items-center justify-center text-white font-semibold shrink-0 ${cellClass(
                    id,
                  )}`}
                  style={{
                    minWidth: '2.96vh',
                    height: '2.96vh',
                    padding: '0 0.8vh',
                    fontSize: '1vh',
                  }}
                >
                  {b.label || id}
                </div>
                <span
                  className="text-white font-medium"
                  style={{ fontSize: '1.1vh' }}
                >
                  $ {formatDots(b.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
