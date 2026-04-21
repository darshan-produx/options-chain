'use client';

import React, { useRef, useCallback, useEffect } from 'react';
import { OptionsRow, Preferences, ColDef } from '../types';
import { ChevronUpDown, QuestionIcon } from './Icons';

interface OptionsChainProps {
  rows: OptionsRow[];
  atmStrike: string;
  atmChange: string;
  prefs: Preferences;
  onLtpInfo: () => void;
}

const COL_W      = 76;
const STRIKE_W   = 88;
const HEADER_H   = 40;
const ATM_LINE_H = 36; // height of the floating ATM separator row

// Left columns — LTR array inside RTL container: last = rightmost = LTP (closest to strike)
const LEFT_COLS: ColDef[] = [
  { id: 'callVega',  header: 'Vega',  width: COL_W, getValue: r => r.callVega  ?? '' },
  { id: 'callTheta', header: 'Theta', width: COL_W, getValue: r => r.callTheta ?? '' },
  { id: 'callGamma', header: 'Gamma', width: COL_W, getValue: r => r.callGamma ?? '' },
  { id: 'callDelta', header: 'Delta', width: COL_W, getValue: r => r.callDelta ?? '' },
  { id: 'callIv',    header: 'IV',    width: COL_W, getValue: r => r.callIv    ?? '' },
  { id: 'callOi',    header: 'OI',    width: COL_W, getValue: r => r.callOi    ?? '' },
  { id: 'callLtp',   header: 'LTP',   width: COL_W, getValue: r => r.callLtp,
    getChange: r => r.callChange ?? '' },
];

// Right columns — LTR: first = leftmost = LTP (closest to strike)
const RIGHT_COLS: ColDef[] = [
  { id: 'putLtp',   header: 'LTP',   width: COL_W, getValue: r => r.putLtp,
    getChange: r => r.putChange ?? '' },
  { id: 'putOi',    header: 'OI',    width: COL_W, getValue: r => r.putOi    ?? '' },
  { id: 'putIv',    header: 'IV',    width: COL_W, getValue: r => r.putIv    ?? '' },
  { id: 'putDelta', header: 'Delta', width: COL_W, getValue: r => r.putDelta ?? '' },
  { id: 'putGamma', header: 'Gamma', width: COL_W, getValue: r => r.putGamma ?? '' },
  { id: 'putTheta', header: 'Theta', width: COL_W, getValue: r => r.putTheta ?? '' },
  { id: 'putVega',  header: 'Vega',  width: COL_W, getValue: r => r.putVega  ?? '' },
];

const LEFT_TOTAL_W  = LEFT_COLS.reduce((s, c) => s + c.width, 0);
const RIGHT_TOTAL_W = RIGHT_COLS.reduce((s, c) => s + c.width, 0);

function ColCell({ col, row, prefs }: { col: ColDef; row: OptionsRow; prefs: Preferences }) {
  const main = col.getValue(row);
  const rawChange = col.getChange ? col.getChange(row) : null;
  let change: string | null = null;
  if (prefs.ltpChange && rawChange) {
    change = prefs.changeValue === 'Absolute'
      ? (rawChange.startsWith('-') ? '-$0.54' : '+$0.01')
      : rawChange;
  }
  return (
    <div className="flex flex-col items-center justify-center shrink-0" style={{ width: col.width, height: '100%' }}>
      <span className="text-[13px] font-medium text-[#0e0f11] whitespace-nowrap">{main}</span>
      {change && (
        <span className={`text-[10px] font-medium mt-[1px] ${change.startsWith('-') ? 'text-red-500' : 'text-green-600'}`}>
          {change}
        </span>
      )}
    </div>
  );
}

// Ascending strike order: i < atmInsertIdx → lower strikes → ITM for calls (green)
function rowBg(i: number, atmInsertIdx: number, side: 'call' | 'put'): string {
  const lowerStrike = i < atmInsertIdx;
  const isItm = side === 'call' ? lowerStrike : !lowerStrike;
  return isItm ? 'bg-green-50' : 'bg-yellow-50';
}

export default function OptionsChain({ rows, atmStrike, atmChange, prefs, onLtpInfo }: OptionsChainProps) {
  const showCall = prefs.view !== 'Put';
  const showPut  = prefs.view !== 'Call';
  const rowH     = prefs.ltpChange ? 64 : 52;

  // Index of first row whose strike > atmStrike — separator is inserted just before it
  const atmPrice     = parseFloat(atmStrike);
  const atmInsertIdx = rows.findIndex(r => parseFloat(r.strike) > atmPrice);

  const leftRef   = useRef<HTMLDivElement>(null);
  const strikeRef = useRef<HTMLDivElement>(null);
  const rightRef  = useRef<HTMLDivElement>(null);
  const syncingV  = useRef(false);
  const syncingH  = useRef(false);

  // Auto-scroll so the ATM line is vertically centered on mount
  useEffect(() => {
    if (atmInsertIdx < 0) return;
    requestAnimationFrame(() => {
      const containerH = strikeRef.current?.clientHeight ?? 400;
      const atmTop     = HEADER_H + atmInsertIdx * rowH;
      const scrollTo   = atmTop + ATM_LINE_H / 2 - containerH / 2;
      [leftRef, strikeRef, rightRef].forEach(ref => {
        if (ref.current) ref.current.scrollTop = Math.max(0, scrollTo);
      });
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLeftScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (!syncingV.current) {
      syncingV.current = true;
      if (strikeRef.current) strikeRef.current.scrollTop = el.scrollTop;
      if (rightRef.current)  rightRef.current.scrollTop  = el.scrollTop;
      syncingV.current = false;
    }
    if (!syncingH.current) {
      syncingH.current = true;
      if (rightRef.current) rightRef.current.scrollLeft = Math.abs(el.scrollLeft);
      syncingH.current = false;
    }
  }, []);

  const handleStrikeScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    if (syncingV.current) return;
    syncingV.current = true;
    const top = e.currentTarget.scrollTop;
    if (leftRef.current)  leftRef.current.scrollTop  = top;
    if (rightRef.current) rightRef.current.scrollTop = top;
    syncingV.current = false;
  }, []);

  const handleRightScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (!syncingV.current) {
      syncingV.current = true;
      if (strikeRef.current) strikeRef.current.scrollTop = el.scrollTop;
      if (leftRef.current)   leftRef.current.scrollTop   = el.scrollTop;
      syncingV.current = false;
    }
    if (!syncingH.current) {
      syncingH.current = true;
      if (leftRef.current) leftRef.current.scrollLeft = -el.scrollLeft;
      syncingH.current = false;
    }
  }, []);

  const isPos = atmChange.startsWith('+');

  return (
    <div className="flex-1 flex flex-col overflow-hidden">

      {/* CALL / What is LTP? / PUT label row */}
      <div className="flex shrink-0 bg-white">
        {showCall && (
          <div className="flex-1 flex items-center justify-center h-[34px]">
            <span className="text-[11px] font-medium text-[#636363]">CALL</span>
          </div>
        )}
        <div className="shrink-0 flex items-center justify-center gap-[4px] h-[34px]" style={{ width: STRIKE_W }}>
          <span className="text-[11px] font-medium text-[#636363] whitespace-nowrap">What is LTP?</span>
          <button onClick={onLtpInfo} className="flex items-center justify-center">
            <QuestionIcon />
          </button>
        </div>
        {showPut && (
          <div className="flex-1 flex items-center justify-center h-[34px]">
            <span className="text-[11px] font-medium text-[#636363]">PUT</span>
          </div>
        )}
      </div>

      {/* Three-panel table */}
      <div className="flex flex-1 min-h-0">

        {/* ── LEFT (call) panel ── */}
        {showCall && (
          <div ref={leftRef} className="flex-1 overflow-auto border-r border-[#e9e9e9]"
            style={{ direction: 'rtl' }} onScroll={handleLeftScroll}>
            <div className="sticky top-0 z-10 bg-white border-b border-[#e9e9e9] flex"
              style={{ direction: 'ltr', minWidth: LEFT_TOTAL_W, height: HEADER_H }}>
              {LEFT_COLS.map(col => (
                <div key={col.id} className="flex items-center justify-center shrink-0 text-[12px] font-medium text-[#636363]" style={{ width: col.width }}>
                  {col.header}
                </div>
              ))}
            </div>
            <div style={{ direction: 'ltr', minWidth: LEFT_TOTAL_W }}>
              {rows.map((row, i) => (
                <React.Fragment key={i}>
                  {i === atmInsertIdx && (
                    <div className="flex items-center" style={{ minWidth: LEFT_TOTAL_W, height: ATM_LINE_H }}>
                      <div className="h-[2px] bg-[#1d1d1d]" style={{ width: LEFT_TOTAL_W }} />
                    </div>
                  )}
                  <div
                    className={`flex border-b border-[#f0f0f0] ${rowBg(i, atmInsertIdx, 'call')}`}
                    style={{ minWidth: LEFT_TOTAL_W, height: rowH }}
                  >
                    {LEFT_COLS.map(col => (
                      <ColCell key={col.id} col={col} row={row} prefs={prefs} />
                    ))}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* ── STRIKE (center) panel ── */}
        <div ref={strikeRef} className="shrink-0 overflow-y-auto overflow-x-hidden bg-[#f7f7f7]"
          style={{ width: STRIKE_W }} onScroll={handleStrikeScroll}>
          <div className="sticky top-0 z-10 bg-white border-b border-[#e9e9e9] flex items-center justify-center gap-1"
            style={{ height: HEADER_H, borderLeft: '1px solid #e9e9e9', borderRight: '1px solid #e9e9e9' }}>
            <span className="text-[12px] font-medium text-[#636363]">Strike</span>
            <ChevronUpDown />
          </div>
          {rows.map((row, i) => (
            <React.Fragment key={i}>
              {i === atmInsertIdx && (
                <div className="relative flex items-center justify-center"
                  style={{ height: ATM_LINE_H, borderLeft: '1px solid #e9e9e9', borderRight: '1px solid #e9e9e9' }}>
                  {/* horizontal line */}
                  <div className="absolute left-0 right-0 h-[2px] bg-[#1d1d1d]" />
                  {/* price pill */}
                  <div className="relative flex items-center gap-[5px] bg-[#1d1d1d] text-white px-2.5 py-[5px] rounded-full z-10 whitespace-nowrap">
                    <span className="text-[12px] font-bold">{atmStrike}</span>
                    <span className={`text-[10px] font-semibold ${isPos ? 'text-green-400' : 'text-red-400'}`}>{atmChange}</span>
                  </div>
                </div>
              )}
              <div className="flex flex-col items-center justify-center border-b border-[#f0f0f0] bg-[#f7f7f7]"
                style={{ height: rowH, borderLeft: '1px solid #e9e9e9', borderRight: '1px solid #e9e9e9' }}>
                <span className="text-[13px] font-medium text-[#0e0f11]">{row.strike}</span>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* ── RIGHT (put) panel ── */}
        {showPut && (
          <div ref={rightRef} className="flex-1 overflow-auto border-l border-[#e9e9e9]"
            onScroll={handleRightScroll}>
            <div className="sticky top-0 z-10 bg-white border-b border-[#e9e9e9] flex"
              style={{ minWidth: RIGHT_TOTAL_W, height: HEADER_H }}>
              {RIGHT_COLS.map(col => (
                <div key={col.id} className="flex items-center justify-center shrink-0 text-[12px] font-medium text-[#636363]" style={{ width: col.width }}>
                  {col.header}
                </div>
              ))}
            </div>
            <div style={{ minWidth: RIGHT_TOTAL_W }}>
              {rows.map((row, i) => (
                <React.Fragment key={i}>
                  {i === atmInsertIdx && (
                    <div className="flex items-center" style={{ minWidth: RIGHT_TOTAL_W, height: ATM_LINE_H }}>
                      <div className="h-[2px] bg-[#1d1d1d]" style={{ width: RIGHT_TOTAL_W }} />
                    </div>
                  )}
                  <div
                    className={`flex border-b border-[#f0f0f0] ${rowBg(i, atmInsertIdx, 'put')}`}
                    style={{ minWidth: RIGHT_TOTAL_W, height: rowH }}
                  >
                    {RIGHT_COLS.map(col => (
                      <ColCell key={col.id} col={col} row={row} prefs={prefs} />
                    ))}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky ITM / ATM / OTM legend footer */}
      <div className="shrink-0 flex items-center justify-between px-5 py-2 border-t border-[#e9e9e9] bg-white">
        <div className="flex items-center gap-[5px]">
          <div className="w-[8px] h-[8px] rounded-[2px] bg-green-100 border border-green-300 shrink-0" />
          <span className="text-[11px] font-medium text-[#636363]">ITM</span>
          <span className="text-[10px] text-[#9e9e9e] whitespace-nowrap">(In The Money)</span>
        </div>
        <div className="flex items-center gap-[5px]">
          <div className="w-[8px] h-[8px] rounded-[2px] bg-[#1d1d1d] shrink-0" />
          <span className="text-[11px] font-medium text-[#636363]">ATM</span>
          <span className="text-[10px] text-[#9e9e9e] whitespace-nowrap">(At The Money)</span>
        </div>
        <div className="flex items-center gap-[5px]">
          <div className="w-[8px] h-[8px] rounded-[2px] bg-yellow-100 border border-yellow-300 shrink-0" />
          <span className="text-[11px] font-medium text-[#636363]">OTM</span>
          <span className="text-[10px] text-[#9e9e9e] whitespace-nowrap">(Out of The Money)</span>
        </div>
      </div>
    </div>
  );
}
