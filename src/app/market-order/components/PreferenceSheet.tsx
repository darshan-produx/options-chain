'use client';

import { Preferences, ViewMode, ChangeValueMode } from '../types';

interface Props {
  open: boolean;
  prefs: Preferences;
  onChange: (p: Preferences) => void;
  onClose: () => void;
}

function SegmentControl<T extends string>({
  options, value, onChange,
}: { options: T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex bg-white border border-[#e5e5ea] rounded-[8px] p-[2px] gap-[2px]">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-3 h-[28px] rounded-[6px] text-[13px] font-medium transition-colors ${
            value === opt ? 'bg-[#e5e5ea] text-black' : 'text-[#636363]'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`w-[54px] h-[20px] rounded-full flex items-center px-[2px] transition-colors ${
        on ? 'bg-black justify-end' : 'bg-[#e9e9e9] justify-start'
      }`}
    >
      <div className="w-[17px] h-[17px] bg-white rounded-full shadow-sm" />
    </button>
  );
}

export default function PreferenceSheet({ open, prefs, onChange, onClose }: Props) {
  const set = (patch: Partial<Preferences>) => onChange({ ...prefs, ...patch });

  return (
    <>
      <div
        className={`absolute inset-0 bg-black/40 z-20 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div
        className={`absolute bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-30 transition-transform duration-300 ease-out ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-[36px] h-[4px] bg-[#d1d1d6] rounded-full" />
        </div>

        <div className="px-5 pb-2">
          <h2 className="text-[20px] font-semibold text-[#0e0f11]">Preference</h2>
        </div>

        <div className="px-5 pb-4 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-medium text-[#0e0f11]">View</span>
            <SegmentControl<ViewMode>
              options={['Both', 'Call', 'Put']}
              value={prefs.view}
              onChange={(v) => set({ view: v })}
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[15px] font-medium text-[#0e0f11]">LTP Change</span>
            <Toggle on={prefs.ltpChange} onToggle={() => set({ ltpChange: !prefs.ltpChange })} />
          </div>

          {prefs.ltpChange && (
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-medium text-[#0e0f11]">Change Value</span>
              <SegmentControl<ChangeValueMode>
                options={['Percentage', 'Absolute']}
                value={prefs.changeValue}
                onChange={(v) => set({ changeValue: v })}
              />
            </div>
          )}
        </div>

        <div className="flex justify-center py-3">
          <div className="w-[144px] h-[5px] bg-black rounded-full" />
        </div>
      </div>
    </>
  );
}
