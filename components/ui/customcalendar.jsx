"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export default function CustomCalendar({ selected, onSelect, disabled }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(selected || today);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();

  const cells = [];

  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: daysInPrev - i, isPrev: true });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, currentMonth: true });
  }

  for (let d = 1; d <= 42 - cells.length; d++) {
    cells.push({ day: d, isNext: true });
  }

  const getDate = (cell) =>
    cell.isPrev
      ? new Date(year, month - 1, cell.day)
      : cell.isNext
      ? new Date(year, month + 1, cell.day)
      : new Date(year, month, cell.day);

  const isSameDay = (a, b) =>
    a &&
    b &&
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear();

  return (
    <div
      className="w-fit rounded-xl overflow-hidden border border-white/10 shadow-lg"
      style={{
        background:
          "linear-gradient(145deg, #0d0d0d 0%, #1a1a2e 60%, #0f3460 100%)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 pt-3 pb-2">
        <button
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          className="w-7 h-7 flex items-center justify-center rounded-full text-white/40 hover:text-white hover:bg-white/10"
        >
          <ChevronLeft className="w-3 h-3" />
        </button>

        <div className="text-center text-xs">
          <span className="text-white font-semibold">
            {MONTHS[month]}
          </span>
          <span className="ml-1 text-white/30">{year}</span>
        </div>

        <button
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          className="w-7 h-7 flex items-center justify-center rounded-full text-white/40 hover:text-white hover:bg-white/10"
        >
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 px-2 pb-1">
        {DAYS.map((d) => (
          <div
            key={d}
            className="text-center text-[9px] font-bold text-white/20"
          >
            {d}
          </div>
        ))}
      </div>

      <div className="mx-2 h-px bg-white/5 mb-1" />

      {/* Dates */}
      <div className="grid grid-cols-7 gap-y-0.5 px-2 pb-3">
        {cells.map((cell, i) => {
          const date = getDate(cell);
          const isSelected = isSameDay(date, selected);
          const isToday = isSameDay(date, today);
          const isDisabled = disabled?.(date);
          const isOutside = !cell.currentMonth;

          return (
            <button
              key={i}
              onClick={() => !isDisabled && onSelect(date)}
              disabled={isDisabled}
              className={cn(
                "mx-auto flex items-center justify-center w-7 h-7 rounded-full text-xs transition-all",
                isSelected && "text-white scale-105",
                !isSelected && !isDisabled && !isOutside && "text-white/70 hover:bg-white/10",
                isOutside && "text-white/20",
                isDisabled && "text-white/10 cursor-not-allowed",
                isToday && !isSelected && "text-orange-400 font-bold"
              )}
              style={
                isSelected
                  ? {
                      background:
                        "linear-gradient(135deg, #f97316, #ec4899, #a855f7)",
                    }
                  : {}
              }
            >
              {cell.day}

              {/* Today dot */}
              {isToday && !isSelected && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-orange-400" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}