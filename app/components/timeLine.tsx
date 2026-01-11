"use client";

import React, { useMemo } from "react";

type Booking = { start: string; end: string };

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function minutesSinceOpen(date: string, timeISO: string, openHour: number) {
  // timeISO är ISO-string (b.start / b.end)
  const d = new Date(timeISO);
  const hh = d.getHours();
  const mm = d.getMinutes();
  return (hh - openHour) * 60 + mm;
}

function timeStrFromMinutes(openHour: number, mins: number) {
  const total = openHour * 60 + mins;
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  return `${pad2(hh)}:${pad2(mm)}`;
}

export default function DayTimeline({
  date,
  openHour = 8,
  closeHour = 22,
  stepMin = 15,
  pxPerMin = 2,
  bookings,
  selectedTime,
  durationMin,
  onPickTime,
}: {
  date: string;
  openHour?: number;
  closeHour?: number;
  stepMin?: number;
  pxPerMin?: number;
  bookings: Booking[];
  selectedTime: string | null;
  durationMin: number;
  onPickTime: (t: string) => void;
}) {
  const dayMinutes = (closeHour - openHour) * 60;
  const dayStartMinutes = openHour * 60;
  const dayEndMinutes = closeHour * 60;

  const slots = useMemo(() => {
    const arr: { t: string; mins: number }[] = [];
    for (let m = 0; m <= dayMinutes - stepMin; m += stepMin) {
      arr.push({ t: timeStrFromMinutes(openHour, m), mins: m });
    }
    return arr;
  }, [dayMinutes, openHour, stepMin]);

  const isSlotAvailable = (t: string) => {
    const [hh, mm] = t.split(":").map(Number);
    const startMinutes = hh * 60 + mm;
    const endMinutes = startMinutes + durationMin;

    if (endMinutes > dayEndMinutes) return false;
    if (startMinutes < dayStartMinutes) return false;

    const slotStart = new Date(`${date}T${t}:00`).getTime();
    const slotEnd = slotStart + durationMin * 60_000;

    return !bookings.some((b) => {
      const bStart = new Date(b.start).getTime();
      const bEnd = new Date(b.end).getTime();
      return slotStart < bEnd && bStart < slotEnd;
    });
  };

  // blocka bara slots som är inne i bokningar
  function isSlotOccupied(t: string) {
    return !isSlotAvailable(t);
  }

  // ghost-block (vald tid)
  const ghost = useMemo(() => {
    if (!selectedTime) return null;
    const startMins =
      Number(selectedTime.slice(0, 2)) * 60 + Number(selectedTime.slice(3, 5)) - openHour * 60;

    return {
      top: Math.max(0, startMins) * pxPerMin,
      height: durationMin * pxPerMin,
      label: `${selectedTime} – ${timeStrFromMinutes(openHour, startMins + durationMin)}`,
    };
  }, [selectedTime, durationMin, openHour, pxPerMin]);

  return (
    <div className="flex gap-4">
      {/* vänster: tidslabels */}
      <div className="w-16 text-sm text-gray-900 select-none">
        {slots.map((s) => (
          <div
            key={s.t}
            style={{ height: stepMin * pxPerMin }}
            className="flex items-start"
          >
            <span className="leading-none mt-1">{s.t}</span>
          </div>
        ))}
      </div>

      {/* höger: timeline */}
      <div className="flex-1">
        <div
          className="relative border border-rose-100 rounded-3xl bg-white/95 overflow-hidden shadow-[0_10px_30px_rgba(236,72,153,0.15)]"
          style={{ height: dayMinutes * pxPerMin }}
        >
          {/* grid lines */}
          {slots.map((s) => (
            <div
              key={s.t}
              className="absolute left-0 right-0 border-t border-rose-50"
              style={{ top: s.mins * pxPerMin }}
            />
          ))}

          {/* klickbara slots */}
          {slots.map((s) => {
            const occupied = isSlotOccupied(s.t);
            const active = selectedTime === s.t;

            return (
              <button
                key={s.t}
                type="button"
                disabled={occupied}
                onClick={() => onPickTime(s.t)}
                className={`absolute left-0 right-0 text-left px-3 outline-none
                  disabled:cursor-not-allowed disabled:opacity-40
                  ${active ? "bg-rose-100" : "hover:bg-rose-50"}`}
                style={{ top: s.mins * pxPerMin, height: stepMin * pxPerMin }}
                title={
                  occupied
                    ? "Slot blocked because it overlaps another booking or extends past closing."
                    : "Välj starttid"
                }
                aria-label={
                  occupied
                    ? `${s.t} unavailable`
                    : `${s.t} available, select to book for ${durationMin} minutes`
                }
              >
                {/* lämna tomt – hover + klick räcker */}
              </button>
            );
          })}

          {/* rendera bokningar som block */}
          {bookings.map((b, i) => {
            const startM = minutesSinceOpen(date, b.start, openHour);
            const endM = minutesSinceOpen(date, b.end, openHour);
            const top = startM * pxPerMin;
            const height = Math.max(10, (endM - startM) * pxPerMin);

            return (
              <div
                key={i}
                className="absolute left-2 right-2 rounded-2xl bg-rose-100 text-rose-900 text-sm px-3 py-2 shadow-sm border border-rose-200"
                style={{ top, height }}
              >
                <div className="font-medium">Booked</div>
                <div className="text-xs">
                  {new Date(b.start).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}{" "}
                  –{" "}
                  {new Date(b.end).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </div>
            );
          })}

          {/* ghost (vald) */}
          {ghost && (
            <div
              className="absolute left-2 right-2 rounded-2xl bg-indigo-200/70 text-indigo-900 text-sm px-3 py-2 border border-indigo-200"
              style={{ top: ghost.top, height: ghost.height }}
            >
              <div className="font-medium">Selected</div>
              <div className="text-xs">{ghost.label}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
