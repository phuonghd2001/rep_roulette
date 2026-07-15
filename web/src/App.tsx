import { useState, useEffect } from 'react';
import './App.css';
import './style.scss';
import { useNuiEvent } from '@/ultis/useNuiEvent';
import { fetchNui } from '@/ultis/fetchNui';
import bgraw from '@/assets/bgraw.jpg';
import chipBg from '@/assets/chip-bg.png';
import { Toaster } from '@/components/ui/sonner';
import Topbar from './components/topbar';
import RouletteGame from './components/roulette/RouletteGame';

function App() {
  const [show, setShow] = useState(true);
  const [lang, setLang] = useState({
    available: 'Hiện có',
    unit_price: 'Đơn giá',
    total_price: 'Tổng',
    sell: 'Bán',
    min: 'Min',
    max: 'Max',
  });

  const [userData, setUserData] = useState({
    coins: 231231232500,
    money: 1000,
    bank: 5000,
    vip: false,
  });

  const [data, setData] = useState<any[]>([]);
  const tabLabels: any = [
    { key: 'home', label: 'UPDATE', icon: 'lucide:home' },
  ];

  useEffect(() => {
    fetchNui('uiReady', true);
  }, []);

  useNuiEvent('setLang', (data) => {
    setLang(data);
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && show) {
        fetchNui('closeCrafting');
        setShow(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [show]);

  return show ? (
    <>
      <Toaster />
      <div className="absolute inset-0 w-screen h-screen z-5 overflow-hidden">
        <Topbar tabLabels={tabLabels} userData={userData} lang={lang} />
        <RouletteGame userData={userData} />

        {/* Trang trí chip ở góc dưới phải */}
        <img
          src={chipBg}
          draggable={false}
          alt=""
          className="absolute -right-[10vh] -bottom-[17vh] pointer-events-none z-10 select-none"
          style={{ width: '42.3vh', height: '42.3vh', objectFit: 'contain' }}
        />
      </div>
      <div className="absolute w-full h-full object-cover -z-1">
        <img
          draggable={false}
          src={bgraw}
          alt=""
          className="absolute w-full h-full object-cover z-4 opacity-80"
        />
      </div>
    </>
  ) : null;
}

export default App;
