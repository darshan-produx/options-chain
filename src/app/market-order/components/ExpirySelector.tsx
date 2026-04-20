'use client';

import { ExpiryTab } from '../types';

interface ExpirySelectorProps {
  tabs: ExpiryTab[];
  activeId: string;
  onChange: (id: string) => void;
}

export default function ExpirySelector({ tabs, activeId, onChange }: ExpirySelectorProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <span className="text-[12px] font-medium text-[#bdbdbd] shrink-0">Expiry</span>
      <div className="flex gap-1 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`shrink-0 px-3 h-[26px] rounded-[4px] text-[12px] font-bold transition-colors ${
              activeId === tab.id
                ? 'bg-[#1d1d1d] text-white'
                : 'bg-[#e9e9e9] text-[#636363]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
