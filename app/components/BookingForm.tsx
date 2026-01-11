"use client";

import { useMemo, useState } from "react";
import { Calendar, Clock } from "lucide-react";
import type { Resource } from "../lib/types";
import { getCurrentUser } from "../lib/storage";
import { addBooking, generateId, getAllBookings } from "../lib/storage";
import Toast from "./Toast";
import { useRouter } from "next/navigation";

const DURATIONS_MIN = [10, 15, 30, 45, 60, 90, 120, 180];

function formatMin(min: number) {
  if (min < 60) return `${min} min`;
  if (min === 60) return "1 hour";
  if (min === 90) return "1h 30min";
  if (min % 60 === 0) return `${min / 60} hours`;
  return `${Math.floor(min / 60)}h ${min % 60}min`;
}

function generateTimes(stepMin = 15) {
  const times: string[] = [];
  for (let h = 6; h <= 23; h++) {
    for (let m = 0; m < 60; m += stepMin) {
      const hh = String(h).padStart(2, "0");
      const mm = String(m).padStart(2, "0");
      times.push(`${hh}:${mm}`);
    }
  }
  return times;
}

function toLabel(t: string) {
  const [hh, mm] = t.split(":").map(Number);
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

function timeToMinutes(t: string) {
  const [hh, mm] = t.split(":").map(Number);
  return hh * 60 + mm;
}

function isOverlapping(startA: number, endA: number, startB: number, endB: number) {
  return startA < endB && endA > startB;
}

function isSlotBooked(
  bookings: any[],
  resource: Resource,
  date: string,
  startTime: number,
  endTime: number
) {
  const overlapping = bookings.find((b) => {
    if (b.resource !== resource || b.date !== date) return false;
    const bStart = timeToMinutes(b.startTime);
    const bEnd = timeToMinutes(b.endTime);
    return isOverlapping(startTime, endTime, bStart, bEnd);
  });
  return !!overlapping;
}

export default function BookingForm({ resource }: { resource: Resource }) {
  const today = new Date().toISOString().slice(0, 10);
  const allBookings = useMemo(() => getAllBookings(), []);

  const [date, setDate] = useState(today);
  const [durationMin, setDurationMin] = useState(60);
  const [customMin, setCustomMin] = useState<string>("");
  const [customTime, setCustomTime] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Exempel-regel: spis = 60 min, hela köket = 180 min (valfritt)
  const allowedDurations = useMemo(() => {
    if (resource === "entire-kitchen") return [60, 90, 120, 150, 180 ];
    if (resource.startsWith("stove")) return [10, 30, 60, 120, 150];
    return DURATIONS_MIN;
  }, [resource]);

  // step 30min and limit to 08:00-20:00
  const times = useMemo(
    () =>
      generateTimes(30).filter((t) => {
        const hour = Number(t.slice(0, 2));
        return hour >= 8 && hour <= 20;
      }),
    []
  );
  const router = useRouter();

  const effectiveDuration = useMemo(() => {
    const c = Number(customMin);
    if (customMin.trim() !== "" && Number.isFinite(c) && c > 0) return c;
    return durationMin;
  }, [customMin, durationMin]);

  return (
    <div className="space-y-6">
      {/* Select Date */}
      <div className="bg-white rounded-xl text-black shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 text-gray-900 mb-4">
          <Calendar className="w-5 h-5" />
          <h3 className="font-medium">Select Date</h3>
        </div>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Select Duration */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 text-gray-900 mb-4">
          <Clock className="w-5 h-5" />
          <h3 className="font-medium">Select Duration</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {allowedDurations.map((min) => {
            const active = effectiveDuration === min && customMin.trim() === "";
            return (
              <button
                key={min}
                type="button"
                onClick={() => {
                  setCustomMin("");
                  setDurationMin(min);
                }}
                className={`border rounded-lg px-4 py-3 transition ${
                active
                ? "border-indigo-500 bg-indigo-50 text-black"
                : "border-gray-300 text-gray-900 hover:bg-gray-50"
            }`}

              >
                {formatMin(min)}
              </button>
            );
          })}
        </div>

        {/* Custom minutes */}
        <div className="mt-5 flex flex-col md:flex-row md:items-center gap-3">
          <label className="text-gray-900 font-medium w-full md:w-auto">
            Custom (minutes):
          </label>
          <input
            value={customMin}
            onChange={(e) => setCustomMin(e.target.value.replace(/[^\d]/g, ""))}
            placeholder="e.g., 25"
            className="flex-1 border border-gray-300 text-black rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Available Time Slots */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2 text-gray-900">
            <Clock className="w-5 h-5" />
            <h3 className="font-medium">Available Time Slots</h3>
          </div>
          <div className="text-black">
            Duration: <span className="font-medium">{formatMin(effectiveDuration)}</span>
          </div>
        </div>

        <div className="max-h-56 overflow-auto pr-2">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {times.map((t) => {
              const active = selectedTime === t;
              const startMin = timeToMinutes(t);
              const endMin = startMin + effectiveDuration;
              const fitsInDay = endMin <= 24 * 60;
              const isPast = date === today && startMin <= new Date().getHours() * 60 + new Date().getMinutes();
              const isBooked = isSlotBooked(
                allBookings,
                resource,
                date,
                startMin,
                endMin
              );
              const disabled = !fitsInDay || isPast || isBooked;

              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => !disabled && setSelectedTime(t)}
                  aria-pressed={active}
                  aria-disabled={disabled}
                  title={disabled ? (isBooked ? "Already booked" : isPast ? "Past time" : "Does not fit duration") : toLabel(t)}
                  className={`border rounded-lg px-4 py-3 transition ${
                    active
                      ? "border-indigo-500 bg-indigo-50 text-black"
                      : disabled
                      ? "border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50"
                      : "border-gray-300 text-black hover:bg-gray-50"
                  }`}
                >
                  {toLabel(t)}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <label className="text-gray-900 font-medium">Custom time:</label>
            <input
              type="time"
              value={customTime}
              onChange={(e) => {
                const val = e.target.value;
                setCustomTime(val);
                if (!val) {
                  setSelectedTime(null);
                  return;
                }
                const startMin = timeToMinutes(val);
                const endMin = startMin + effectiveDuration;
                const fitsInDay = endMin <= 24 * 60;
                const isPast = date === today && startMin <= new Date().getHours() * 60 + new Date().getMinutes();
                const isBooked = isSlotBooked(
                  allBookings,
                  resource,
                  date,
                  startMin,
                  endMin
                );

                if (fitsInDay && !isPast && !isBooked) {
                  setSelectedTime(val);
                } else {
                  setSelectedTime(null);
                  if (isBooked) {
                    setToast("This time slot is already booked.");
                  } else {
                    setToast("Custom time not available");
                  }
                }
              }}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <span className="text-sm text-gray-500">(HH:MM)</span>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setSelectedTime(null)}
            className="px-4 py-2 border border-gray-300 text-black rounded-lg hover:bg-gray-50 transition"
          >
            Clear
          </button>
          <button
            type="button"
            disabled={!selectedTime}
            onClick={() => {
              const user = getCurrentUser();
              if (!user) {
                setToast("Please sign in first");
                setTimeout(() => router.push("/login"), 700);
                return;
              }
              if (!selectedTime) return;

              const [sh, sm] = selectedTime.split(":");
              const start = `${sh}:${sm}`;
              const startMin = timeToMinutes(start);
              const endMin = startMin + effectiveDuration;

              if (isSlotBooked(allBookings, resource, date, startMin, endMin)) {
                setToast("This time slot is no longer available.");
                return;
              }

              const eh = String(Math.floor(endMin / 60)).padStart(2, "0");
              const em = String(endMin % 60).padStart(2, "0");
              const end = `${eh}:${em}`;

              const booking = {
                id: generateId(),
                studentId: user.id,
                studentName: user.name,
                resource,
                date,
                startTime: start,
                endTime: end,
                duration: Math.round(effectiveDuration / 60 * 100) / 100,
                cleanlinessReported: false,
              };

              addBooking(booking as any);
              setToast("Booking saved");
              setTimeout(() => router.push("/my-bookings"), 700);
            }}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700 transition"
          >
            Confirm booking
          </button>
        </div>

        <p className="text-xs text-black-500 mt-3">
          (UI only) Selected: {date} {selectedTime ?? "--:--"} for {formatMin(effectiveDuration)}
        </p>
      <Toast message={toast} onClose={() => setToast(null)} />
      </div>
    </div>
  );
}


// CompactTimes removed; replaced by direct grid + custom time input in BookingForm
