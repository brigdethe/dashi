import React, { useState, useRef, useCallback } from 'react';
import { Calendar, ChevronDown, Check } from 'lucide-react';
import { FluidPopover } from './common/FluidPopover';
import { useDismissible } from '../hooks/useDismissible';

interface TopDatesProps {
  onAddWidget?: () => void;
}

export const TopDates: React.FC<TopDatesProps> = ({ onAddWidget }) => {
  const [dateRange1, setDateRange1] = useState('Jan 01 – July 31');
  const [dateRange2, setDateRange2] = useState('Aug 01 – Dec 31');
  const [granularity, setGranularity] = useState('Daily');
  const [showDropdown1, setShowDropdown1] = useState(false);
  const [showDropdown2, setShowDropdown2] = useState(false);
  const [showGranularityDropdown, setShowGranularityDropdown] = useState(false);

  const dropdown1Ref = useRef<HTMLDivElement>(null);
  const dropdown2Ref = useRef<HTMLDivElement>(null);
  const granularityRef = useRef<HTMLDivElement>(null);

  const closeDropdown1 = useCallback(() => setShowDropdown1(false), []);
  const closeDropdown2 = useCallback(() => setShowDropdown2(false), []);
  const closeGranularity = useCallback(() => setShowGranularityDropdown(false), []);

  useDismissible(dropdown1Ref, showDropdown1, closeDropdown1);
  useDismissible(dropdown2Ref, showDropdown2, closeDropdown2);
  useDismissible(granularityRef, showGranularityDropdown, closeGranularity);

  const datePresets = [
    'Jan 01 – July 31',
    'Aug 01 – Dec 31',
    'Last 30 Days',
    'Last Quarter',
    'Year to Date (YTD)',
    'Full Year 2026',
  ];

  const granularityOptions = ['Hourly', 'Daily', 'Weekly', 'Monthly'];

  return (
    <div
      className="flex flex-wrap items-center gap-2 text-[13px] select-none"
      id="top-dates"
    >
      <div className="relative" ref={dropdown1Ref}>
        <button
          type="button"
          onClick={() => {
            setShowDropdown1(!showDropdown1);
            setShowDropdown2(false);
            setShowGranularityDropdown(false);
          }}
          id="toolbar-date-range-1"
          aria-expanded={showDropdown1}
          className="h-[36px] px-3 rounded-[10px] bg-white hover:bg-black/[0.02] border border-[#2563EB]/35 flex items-center gap-1.5 font-normal text-[#222222] transition-all shadow-[0_1px_2px_rgba(0,0,0,0.02)] cursor-pointer active:scale-[0.99]"
        >
          <Calendar className="w-3.5 h-3.5 text-[#666666]" />
          <span>{dateRange1}</span>
          <ChevronDown className="w-3 h-3 text-[#777777] ml-0.5" />
        </button>

        <FluidPopover
          open={showDropdown1}
          presenceKey="date-range-1"
          className="absolute left-0 sm:right-0 sm:left-auto top-10 w-52 bg-white rounded-xl shadow-lg border border-[#2563EB]/35 p-1.5 z-40"
          style={{ transformOrigin: 'top left' }}
        >
          {datePresets.map((preset) => (
            <button
              key={preset}
              onClick={() => {
                setDateRange1(preset);
                setShowDropdown1(false);
              }}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between cursor-pointer ${
                dateRange1 === preset
                  ? 'bg-black/[0.05] font-semibold text-[#111111]'
                  : 'text-[#444444] hover:bg-black/[0.03]'
              }`}
            >
              <span>{preset}</span>
              {dateRange1 === preset && <Check className="w-3.5 h-3.5 text-blue-600" />}
            </button>
          ))}
        </FluidPopover>
      </div>

      <span className="text-[#737373] text-[13px] px-0.5">compared to</span>

      <div className="relative" ref={dropdown2Ref}>
        <button
          type="button"
          onClick={() => {
            setShowDropdown2(!showDropdown2);
            setShowDropdown1(false);
            setShowGranularityDropdown(false);
          }}
          id="toolbar-date-range-2"
          aria-expanded={showDropdown2}
          className="h-[36px] px-3 rounded-[10px] bg-white hover:bg-black/[0.02] border border-[#2563EB]/35 flex items-center gap-1.5 font-normal text-[#222222] transition-all shadow-[0_1px_2px_rgba(0,0,0,0.02)] cursor-pointer active:scale-[0.99]"
        >
          <Calendar className="w-3.5 h-3.5 text-[#666666]" />
          <span>{dateRange2}</span>
          <ChevronDown className="w-3 h-3 text-[#777777] ml-0.5" />
        </button>

        <FluidPopover
          open={showDropdown2}
          presenceKey="date-range-2"
          className="absolute left-0 sm:right-0 sm:left-auto top-10 w-52 bg-white rounded-xl shadow-lg border border-[#2563EB]/35 p-1.5 z-40"
          style={{ transformOrigin: 'top left' }}
        >
          {datePresets.map((preset) => (
            <button
              key={preset}
              onClick={() => {
                setDateRange2(preset);
                setShowDropdown2(false);
              }}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between cursor-pointer ${
                dateRange2 === preset
                  ? 'bg-black/[0.05] font-semibold text-[#111111]'
                  : 'text-[#444444] hover:bg-black/[0.03]'
              }`}
            >
              <span>{preset}</span>
              {dateRange2 === preset && <Check className="w-3.5 h-3.5 text-blue-600" />}
            </button>
          ))}
        </FluidPopover>
      </div>

      <div className="relative" ref={granularityRef}>
        <button
          type="button"
          onClick={() => {
            setShowGranularityDropdown(!showGranularityDropdown);
            setShowDropdown1(false);
            setShowDropdown2(false);
          }}
          id="toolbar-granularity"
          aria-expanded={showGranularityDropdown}
          className="h-[36px] px-3 rounded-[10px] bg-white hover:bg-black/[0.02] border border-[#2563EB]/35 flex items-center gap-1 text-[#222222] transition-all shadow-[0_1px_2px_rgba(0,0,0,0.02)] cursor-pointer active:scale-[0.99]"
        >
          <span>{granularity}</span>
          <ChevronDown className="w-3 h-3 text-[#777777] ml-0.5" />
        </button>

        <FluidPopover
          open={showGranularityDropdown}
          presenceKey="granularity"
          className="absolute right-0 top-10 w-32 bg-white rounded-xl shadow-lg border border-[#2563EB]/35 p-1.5 z-40"
        >
          {granularityOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                setGranularity(opt);
                setShowGranularityDropdown(false);
              }}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between cursor-pointer ${
                granularity === opt
                  ? 'bg-black/[0.05] font-semibold text-[#111111]'
                  : 'text-[#444444] hover:bg-black/[0.03]'
              }`}
            >
              <span>{opt}</span>
              {granularity === opt && <Check className="w-3.5 h-3.5 text-blue-600" />}
            </button>
          ))}
        </FluidPopover>
      </div>

      <button
        type="button"
        onClick={onAddWidget}
        id="toolbar-add-widget-btn"
        className="h-[36px] px-3.5 rounded-[10px] bg-white hover:bg-black/[0.02] border border-[#2563EB]/35 flex items-center gap-1 text-[#222222] font-normal transition-all shadow-[0_1px_2px_rgba(0,0,0,0.02)] cursor-pointer active:scale-[0.99]"
      >
        <span>Add widget</span>
        <span className="text-[15px] font-light text-[#555] leading-none ml-0.5">+</span>
      </button>
    </div>
  );
};
