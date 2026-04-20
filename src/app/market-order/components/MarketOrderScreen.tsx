'use client';

import { useState } from 'react';
import StatusBar from './StatusBar';
import OptionsChain from './OptionsChain';
import PreferenceSheet from './PreferenceSheet';
import ExpirySheet from './ExpirySheet';
import LtpInfoSheet from './LtpInfoSheet';
import { CloseIcon, ChevronDownIcon } from './Icons';
import {
  EXPIRY_TABS, EXPIRY_GROUPS, OPTIONS_ROWS,
  ATM_STRIKE, ATM_CHANGE,
  TICKER, LTP, LTP_CHANGE,
  DEFAULT_PREFERENCES,
} from '../data/mockData';
import { Preferences } from '../types';

export default function MarketOrderScreen() {
  const [activeExpiry, setActiveExpiry]   = useState(EXPIRY_TABS[0].id);
  const [expiryOpen,   setExpiryOpen]     = useState(false);
  const [ltpInfoOpen,  setLtpInfoOpen]    = useState(false);
  const [prefOpen,     setPrefOpen]       = useState(false);
  const [prefs, setPrefs]                 = useState<Preferences>(DEFAULT_PREFERENCES);

  const activeTab = EXPIRY_TABS.find(t => t.id === activeExpiry) ?? EXPIRY_TABS[0];

  // "19 Mar 2026" + "0D" → "Mar 19 (0D)"
  function formatExpiry(tab: typeof activeTab) {
    const [day, mon] = tab.label.split(' ');
    return tab.sublabel ? `${mon} ${day} (${tab.sublabel})` : tab.label;
  }

  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden relative">

      <StatusBar />

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 shrink-0 border-b border-[#f0f0f0]">
        {/* Left: close + ticker */}
        <div className="flex items-center gap-3">
          <button className="p-1"><CloseIcon /></button>
          <div className="flex items-center gap-[6px]">
            <span className="text-[17px] font-semibold text-[#0e0f11]">{TICKER}</span>
            <span className="text-[15px] font-medium text-[#0e0f11]">{LTP}</span>
            <span className="text-[13px] font-medium text-green-600">{LTP_CHANGE}</span>
          </div>
        </div>

        {/* Right: expiry dropdown button */}
        <button
          onClick={() => setExpiryOpen(true)}
          className="flex items-center gap-[6px] bg-[#f2f2f7] rounded-[8px] px-3 py-[6px]"
        >
          <span className="text-[13px] font-medium text-[#0e0f11]">
            {formatExpiry(activeTab)}
          </span>
          <ChevronDownIcon />
        </button>
      </div>

      <OptionsChain
        rows={OPTIONS_ROWS}
        atmStrike={ATM_STRIKE}
        atmChange={ATM_CHANGE}
        prefs={prefs}
        onLtpInfo={() => setLtpInfoOpen(true)}
      />

      <ExpirySheet
        open={expiryOpen}
        groups={EXPIRY_GROUPS}
        activeId={activeExpiry}
        onChange={setActiveExpiry}
        onClose={() => setExpiryOpen(false)}
      />

      <LtpInfoSheet
        open={ltpInfoOpen}
        onClose={() => setLtpInfoOpen(false)}
      />

      <PreferenceSheet
        open={prefOpen}
        prefs={prefs}
        onChange={setPrefs}
        onClose={() => setPrefOpen(false)}
      />
    </div>
  );
}
