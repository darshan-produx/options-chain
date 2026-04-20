import { SignalIcon, WifiIcon, BatteryIcon } from './Icons';

export default function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pt-3 pb-1 shrink-0">
      <span className="text-[17px] font-semibold text-[#0e0f11]">9:41</span>
      <div className="flex items-center gap-1.5">
        <SignalIcon />
        <WifiIcon />
        <BatteryIcon />
      </div>
    </div>
  );
}
