'use client';

import React, { useRef, useCallback } from 'react';
import { OptionsRow, Preferences, ColDef } from '../types';
import { ChevronUpDown, QuestionIcon } from './Icons';

interface OptionsChainProps {
  rows: OptionsRow[];
  atmStrike: string;
  atmChange: string;
  prefs: Preferences;
  onLtpInfo: () => void;
}

const COL_W    = 76;
const STRIKE_W = 88;
const HEADER_H = 40;

// Left (call) columns — LTR array, RTL scroll: last item = rightmost = closest to strike (LTP)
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

// Right (put) columns — LTR array, LTR scroll: first item = leftmost = closest to strike (LTP)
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

const LEFT_TOTAL_W  = LEFT_COLS.reduce((s, c)  => s + c.width, 0);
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
  const isNeg = change?.startsWith('-');

  return (
    <div className="flex flex-col items-center justify-center shrink-0" style={{ width: col.width, height: '100%' }}>
      <span className="text-[13px] font-medium text-[#0e0f11] whitespace-nowrap">{main}</span>
      {change && (
        <span className={`text-[10px] font-medium mt-[1px] ${isNeg ? 'text-red-500' : 'text-green-600'}`}>
          {change}
        </span>
      )}
    </div>
  );
}

// ITM → green background, OTM → yellow background
function rowBg(i: number, atmIndex: number, side: 'call' | 'put'): string {
  if (i === atmIndex) return '';
  const aboveAtm = i < atmIndex;
  const isItm = side === 'call' ? !aboveAtm : aboveAtm;
  return isItm ? 'bg-green-50' : 'bg-yellow-50';
}

export default function OptionsChain({ rows, atmStrike, atmChange, prefs, onLtpInfo }: OptionsChainProps) {
  const showCall = prefs.view !== 'Put';
  const showPut  = prefs.view !== 'Call';
  const atmIndex = rows.findIndex(r => r.isAtm);

  const leftRef   = useRef<HTMLDivElement>(null);
  const strikeRef = useRef<HTMLDivElement>(null);
  const rightRef  = useRef<HTMLDivElement>(null);

  const syncingV = useRef(false);
  const syncingH = useRef(false);

  const rowH = prefs.ltpChange ? 64 : 52;

  const handleLeftScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    // Sync vertical
    if (!syncingV.current) {
      syncingV.current = true;
      if (strikeRef.current) strikeRef.current.scrollTop = el.scrollTop;
      if (rightRef.current)  rightRef.current.scrollTop  = el.scrollTop;
      syncingV.current = false;
    }
    // Mirror horizontal: left RTL scrollLeft is 0 (right edge) or negative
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
    // Sync vertical
    if (!syncingV.current) {
      syncingV.current = true;
      if (strikeRef.current) strikeRef.current.scrollTop = el.scrollTop;
      if (leftRef.current)   leftRef.current.scrollTop   = el.scrollTop;
      syncingV.current = false;
    }
    // Mirror horizontal: right LTR scrollLeft is positive
    if (!syncingH.current) {
      syncingH.current = true;
      if (leftRef.current) leftRef.current.scrollLeft = -el.scrollLeft;
      syncingH.current = false;
    }
  }, []);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">

      {/* CALL / What is LTP? / PUT label row */}
      <div className="flex shrink-0 border-b border-[#e9e9e9] bg-white">
        {showCall && (
          <div className="flex-1 flex items-center justify-center h-[38px]">
            <span className="text-[13px] font-semibold text-[#0e0f11] tracking-widest">CALL</span>
          </div>
        )}
        <div
          className="shrink-0 flex items-center justify-center gap-[4px] h-[38px] bg-[#f7f7f7]"
          style={{ width: STRIKE_W, borderLeft: showCall ? '1px solid #e9e9e9' : undefined, borderRight: showPut ? '1px solid #e9e9e9' : undefined }}
        >
          <span className="text-[10px] font-medium text-[#636363] whitespace-nowrap">What is LTP?</span>
          <button onClick={onLtpInfo} className="flex items-center justify-center">
            <QuestionIcon />
          </button>
        </div>
        {showPut && (
          <div className="flex-1 flex items-center justify-center h-[38px]">
            <span className="text-[13px] font-semibold text-[#0e0f11] tracking-widest">PUT</span>
          </div>
        )}
      </div>

      {/* Three-panel table */}
      <div className="flex flex-1 min-h-0">

        {/* ── LEFT (call) panel — direction:rtl makes LTP visible by default ── */}
        {showCall && (
          <div
            ref={leftRef}
            className="flex-1 overflow-auto border-r border-[#e9e9e9]"
            style={{ direction: 'rtl' }}
            onScroll={handleLeftScroll}
          >
            {/* sticky column header */}
            <div
              className="sticky top-0 z-10 bg-white border-b border-[#e9e9e9] flex"
              style={{ direction: 'ltr', minWidth: LEFT_TOTAL_W, height: HEADER_H }}
            >
              {LEFT_COLS.map(col => (
                <div key={col.id} className="flex items-center justify-center shrink-0 text-[12px] font-medium text-[#636363]" style={{ width: col.width }}>
                  {col.header}
                </div>
              ))}
            </div>
            {/* rows */}
            <div style={{ direction: 'ltr', minWidth: LEFT_TOTAL_W }}>
              {rows.map((row, i) => (
                <div
                  key={i}
                  className={`flex ${rowBg(i, atmIndex, 'call')} ${row.isAtm ? 'border-t-2 border-[#1d1d1d]' : 'border-b border-[#f0f0f0]'}`}
                  style={{ minWidth: LEFT_TOTAL_W, height: rowH }}
                >
                  {LEFT_COLS.map(col => (
                    <ColCell key={col.id} col={col} row={row} prefs={prefs} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── STRIKE (center) panel ── */}
        <div
          ref={strikeRef}
          className="shrink-0 overflow-y-auto overflow-x-hidden bg-[#f7f7f7]"
          style={{ width: STRIKE_W }}
          onScroll={handleStrikeScroll}
        >
          <div
            className="sticky top-0 z-10 bg-white border-b border-[#e9e9e9] flex items-center justify-center gap-1"
            style={{ height: HEADER_H, borderLeft: '1px solid #e9e9e9', borderRight: '1px solid #e9e9e9' }}
          >
            <span className="text-[12px] font-medium text-[#636363]">Strike</span>
            <ChevronUpDown />
          </div>
          {rows.map((row, i) => (
            <div
              key={i}
              className={`flex flex-col items-center justify-center ${row.isAtm ? 'border-t-2 border-[#1d1d1d]' : 'border-b border-[#f0f0f0]'}`}
              style={{ height: rowH, borderLeft: '1px solid #e9e9e9', borderRight: '1px solid #e9e9e9' }}
            >
              {row.isAtm ? (
                <>
                  <span className="text-[11px] font-semibold text-white bg-[#1d1d1d] px-2 py-[2px] rounded-[4px] whitespace-nowrap">
                    {atmStrike}
                  </span>
                  <span className="text-[10px] font-medium text-red-400 mt-[2px]">{atmChange}</span>
                </>
              ) : (
                <span className="text-[13px] font-medium text-[#0e0f11]">{row.strike}</span>
              )}
            </div>
          ))}
        </div>

        {/* ── RIGHT (put) panel ── */}
        {showPut && (
          <div
            ref={rightRef}
            className="flex-1 overflow-auto border-l border-[#e9e9e9]"
            onScroll={handleRightScroll}
          >
            <div
              className="sticky top-0 z-10 bg-white border-b border-[#e9e9e9] flex"
              style={{ minWidth: RIGHT_TOTAL_W, height: HEADER_H }}
            >
              {RIGHT_COLS.map(col => (
                <div key={col.id} className="flex items-center justify-center shrink-0 text-[12px] font-medium text-[#636363]" style={{ width: col.width }}>
                  {col.header}
                </div>
              ))}
            </div>
            <div style={{ minWidth: RIGHT_TOTAL_W }}>
              {rows.map((row, i) => (
                <div
                  key={i}
                  className={`flex ${rowBg(i, atmIndex, 'put')} ${row.isAtm ? 'border-t-2 border-[#1d1d1d]' : 'border-b border-[#f0f0f0]'}`}
                  style={{ minWidth: RIGHT_TOTAL_W, height: rowH }}
                >
                  {RIGHT_COLS.map(col => (
                    <ColCell key={col.id} col={col} row={row} prefs={prefs} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky ITM / ATM / OTM legend footer */}
      <div className="shrink-0 flex items-center justify-between px-5 py-2 border-t border-[#e9e9e9] bg-white">
        <div className="flex items-center gap-[5px]">
          <div className="w-[8px] h-[8px] rounded-[2px] bg-yellow-100 border border-yellow-300 shrink-0" />
          <span className="text-[11px] font-medium text-[#636363]">ITM</span>
          <span className="text-[10px] text-[#9e9e9e] whitespace-nowrap">(In The Money)</span>
        </div>
        <div className="flex items-center gap-[5px]">
          <div className="w-[8px] h-[8px] rounded-[2px] bg-[#1d1d1d] shrink-0" />
          <span className="text-[11px] font-medium text-[#636363]">ATM</span>
          <span className="text-[10px] text-[#9e9e9e] whitespace-nowrap">(At The Money)</span>
        </div>
        <div className="flex items-center gap-[5px]">
          <div className="w-[8px] h-[8px] rounded-[2px] bg-green-100 border border-green-300 shrink-0" />
          <span className="text-[11px] font-medium text-[#636363]">OTM</span>
          <span className="text-[10px] text-[#9e9e9e] whitespace-nowrap">(Out of The Money)</span>
        </div>
      </div>
    </div>
  );
}
