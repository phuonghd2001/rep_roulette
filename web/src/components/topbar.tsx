import React from 'react';
import logoImage from '../assets/logo_w-rep.png';
import wallet from '../assets/wallet.svg';
import { Icon } from '@iconify/react/dist/iconify.js';
import icon from '@/assets/buyer.svg';

// Play click3 audio
// function playClick3Audio() {
//   const audio = new Audio(click3);
//   audio.volume = 0.03;
//   audio.play().catch((err) => console.log('Audio play failed:', err));
// }

// Định dạng số không có đơn vị tiền tệ
function formatNumber(amount: number | string) {
  if (amount === undefined || amount === null) return '.';
  const num = Number(amount);
  if (isNaN(num)) return '.';
  // Nếu số lớn hơn 99,999,999 thì làm tròn về hàng triệu
  if (num >= 100000000) {
    return Math.round(num / 1000000).toLocaleString('en-US') + 'M';
  }
  return num.toLocaleString('en-US');
}

export default function Topbar({
  currentTab,
  setCurrentTab,
  lang,
  tabLabels,
  userData,
}: {
  currentTab?: any;
  setCurrentTab?: (key: any) => void;
  lang: any;
  tabLabels: any;
  userData: any;
}) {
  // Tìm tab hiện tại và kiểm tra xem có submenu không
  const activeTab = tabLabels.find(
    (tab: any) =>
      tab.key === currentTab ||
      tab.sub?.some((subTab: any) => subTab.key === currentTab),
  );
  const hasSubMenu = activeTab?.sub && activeTab.sub.length > 0;
  const parentTab = tabLabels.find((tab: any) =>
    tab.sub?.some((subTab: any) => subTab.key === currentTab),
  );
  const activeParentKey = 'home';

  return (
    <>
      {/* topbar */}
      <div
        className={`absolute top-0 w-full flex justify-center items-center z-50 bg-[#141414]/20 border-b border-[#3d3d3d]/50`}
        style={{
          backdropFilter: 'blur(10px)',
        }}
      >
        <div
          id="box-menu-login"
          className="flex flex-col items-center w-full h-full text-white text-[2vh] z-999"
        >
          <div className="w-full px-[2vh] flex items-center justify-between relative min-h-[7vh] z-30">
            <div className="min-w-[15vh] flex items-center justify-start">
              <img
                draggable={false}
                src={logoImage}
                alt="Logo"
                className="w-[10vh] h-full object-contain scale-75"
              />
            </div>

            <div className="flex items-center justify-center">
              <div className="flex items-end">
                <div
                  className={`
                    relative px-[3vh] py-[2vh] mx-1 transition-all duration-300 ease-in-out bgtopbar border-b-[0.3vh] border-[#5FD8DF]
                  `}
                >
                  <div className="absolute inset-0" />
                  <span className="relative z-10 text-[1.5vh] uppercase tracking-wider flex items-center gap-2">
                    <img src={icon} className="text-[2vh]" />
                    ROULETTE
                  </span>
                </div>
              </div>
            </div>

            <div className="box-date w-[15vh] h-fit items-center justify-center flex">
              <div className="flex items-center justify-end p-2 gap-2">
                <div className="flex flex-col items-end text-xs">
                  Cash
                  <a className="text-[#DE851D] font-medium text-[1.5vh]">
                    {formatNumber(userData.coins)}
                  </a>
                </div>
                <img src={wallet} draggable={false} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
