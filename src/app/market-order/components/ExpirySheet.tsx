'use client';

import { ExpiryGroup } from '../types';

interface Props {
  open: boolean;
  groups: ExpiryGroup[];
  activeId: string;
  onChange: (id: string) => void;
  onClose: () => void;
}

export default function ExpirySheet({ open, groups, activeId, onChange, onClose }: Props) {
  return (
    <>
      <div
        className={`absolute inset-0 bg-black/40 z-20 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div
        className={`absolute bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-30 transition-transform duration-300 ease-out max-h-[75%] flex flex-col ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex justify-center pt-3 pb-1 shrink-0">
          <div className="w-[36px] h-[4px] bg-[#d1d1d6] rounded-full" />
        </div>

        <div className="px-5 pb-3 shrink-0">
          <h2 className="text-[20px] font-semibold text-[#0e0f11]">Expiry</h2>
        </div>

        <div className="overflow-y-auto flex-1 px-5 pb-6">
          {groups.map(group => (
            <div key={group.label} className="mb-5">
              <p className="text-[12px] font-semibold text-[#636363] uppercase tracking-wider mb-2">
                {group.label}
              </p>
              <div className="flex flex-col gap-[2px]">
                {group.tabs.map(tab => {
                  const active = tab.id === activeId;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => { onChange(tab.id); onClose(); }}
                      className={`flex items-center justify-between px-4 py-3 rounded-[10px] transition-colors ${
                        active ? 'bg-[#0e0f11]' : 'bg-[#f7f7f7] hover:bg-[#efefef]'
                      }`}
                    >
                      <span className={`text-[15px] font-medium ${active ? 'text-white' : 'text-[#0e0f11]'}`}>
                        {tab.label}
                      </span>
                      {tab.sublabel && (
                        <span className={`text-[12px] font-medium px-2 py-[2px] rounded-[6px] ${
                          active ? 'bg-white/20 text-white' : 'bg-[#e9e9e9] text-[#636363]'
                        }`}>
                          {tab.sublabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center py-3 shrink-0">
          <div className="w-[144px] h-[5px] bg-black rounded-full" />
        </div>
      </div>
    </>
  );
}
