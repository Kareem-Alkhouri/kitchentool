// app/components/BookingForm.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { Calendar, Clock } from "lucide-react";
import type { Resource } from "../lib/types";

// ✅ ÄNDRA om din fil heter annorlunda:
import DayTimeline from "./timeLine";

const DURATIONS_MIN = [10, 15, 30, 45, 60, 90, 120, 180];

type RemoteBooking = { start: string; end: string };

function formatMin(min: number) {
  if (min < 60) return `${min} min`;
  if (min === 60) return "1 hour";
  if (min === 90) return "1h 30min";
  if (min % 60 === 0) return `${min / 60} hours`;
  return `${Math.floor(min / 60)}h ${min % 60}min`;
}

type RangeKey = "morning" | "afternoon" | "evening";

const RANGES: Record<
  RangeKey,
  { label: string; openHour: number; closeHour: number }
> = {
  morning: { label: "Morning", openHour: 8, closeHour: 12 },
  afternoon: { label: "Afternoon", openHour: 12, closeHour: 16 },
  evening: { label: "Evening", openHour: 16, closeHour: 22 },
};

const RESOURCE_DURATION_RULES: Partial<Record<Resource, number[]>> = {
  "entire-kitchen": [60, 90, 120, 150, 180],
  "stove-1": [10, 30, 60, 120],
  "stove-2": [10, 30, 60, 120],
};

export default function BookingForm({ resource }: { resource: Resource }) {
  const today = new Date().toISOString().slice(0, 10);

  const [date, setDate] = useState(today);
  const [range, setRange] = useState<RangeKey>("evening");

  const [durationMin, setDurationMin] = useState(60);
  const [customMin, setCustomMin] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [bookings, setBookings] = useState<RemoteBooking[]>([]);

  // enkel "userId" lokalt (för demo). Byt senare mot riktig auth.
  const userId =
    typeof window !== "undefined"
      ? (localStorage.getItem("userId") ??
          (localStorage.setItem("userId", crypto.randomUUID()),
          localStorage.getItem("userId")!))
      : "demo-user";

  // Exempel-regel: spis = 60 min, hela köket = 180 min
  const allowedDurations = useMemo(() => {
    if (RESOURCE_DURATION_RULES[resource]) {
      return RESOURCE_DURATION_RULES[resource]!;
    }
    if (resource.startsWith("stove")) {
      return [10, 30, 60, 120];
    }
    return DURATIONS_MIN;
  }, [resource]);

  const effectiveDuration = useMemo(() => {
    const c = Number(customMin);
    if (customMin.trim() !== "" && Number.isFinite(c) && c > 0) return c;
    return durationMin;
  }, [customMin, durationMin]);

  async function loadBookings() {
    try {
      setStatusMessage(null);
      setError(null);
      const qs = new URLSearchParams({
        resourceId: String(resource),
        date,
      });

      const res = await fetch(`/api/bookings?${qs.toString()}`);
      if (!res.ok) throw new Error(`Failed to load bookings (${res.status})`);

      const data = await res.json();
      setBookings(
        (data.bookings ?? []).map((b: RemoteBooking) => ({ start: b.start, end: b.end })),
      );
    } catch (e) {
      const message = e instanceof Error ? e.message : "Could not load bookings";
      setError(message);
      setBookings([]);
    }
  }

  useEffect(() => {
    loadBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resource, date]);

  async function handleConfirm() {
    if (!selectedTime) return;

    setIsSubmitting(true);
    setError(null);
    setStatusMessage(null);

    const start = new Date(`${date}T${selectedTime}:00`).toISOString();
    const end = new Date(
      new Date(`${date}T${selectedTime}:00`).getTime() + effectiveDuration * 60_000
    ).toISOString();

    const payload = {
      resourceId: String(resource),
      start,
      end,
      durationMinutes: effectiveDuration,
      userId,
    };

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Request failed (${res.status})`);
      }

      await loadBookings();
      setSelectedTime(null);

      setStatusMessage("Your booking is confirmed and logged below.");
    } catch (e) {
      const message = e instanceof Error ? e.message : "Something went wrong";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  const currentRange = RANGES[range];

  return (
    <div className="space-y-6">
      {/* Select Date */}
      <div className="bg-white/95 rounded-3xl text-black shadow-[0_15px_40px_rgba(244,114,182,0.1)] border border-rose-100 p-6">
        <div className="flex items-center gap-2 text-gray-900 mb-4">
          <Calendar className="w-5 h-5" />
          <h3 className="font-medium">Select Date</h3>
        </div>

        <input
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setSelectedTime(null);
            setError(null);
          }}
          className="w-full border border-rose-200 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-300"
        />
      </div>

      {/* Select Duration */}
      <div className="bg-white/95 rounded-3xl shadow-[0_15px_40px_rgba(147,197,253,0.2)] border border-indigo-100 p-6">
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
                  setSelectedTime(null);
                }}
                className={`border rounded-2xl px-4 py-3 transition ${
                  active
                    ? "border-rose-400 bg-rose-50 text-rose-900"
                    : "border-rose-100 text-gray-900 hover:bg-rose-50/60"
                }`}
              >
                {formatMin(min)}
              </button>
            );
          })}
        </div>

        {/* Custom minutes */}
        <div className="mt-5 flex flex-col md:flex-row md:items-center gap-3">
          <label className="text-gray-900 font-medium w-full md:w-auto">Custom (minutes):</label>
          <input
            value={customMin}
            onChange={(e) => {
              setCustomMin(e.target.value.replace(/[^\d]/g, ""));
              setSelectedTime(null);
            }}
            placeholder="e.g., 25"
            className="flex-1 border border-indigo-200 text-black rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </div>

      {/* Available Time Slots (Timeline) */}
      <div className="bg-white/95 rounded-3xl shadow-[0_20px_60px_rgba(59,130,246,0.15)] border border-indigo-100 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <div className="flex items-center gap-2 text-gray-900">
            <Clock className="w-5 h-5" />
            <h3 className="font-medium">Available Time Slots</h3>
          </div>

          <div className="text-black">
            Duration: <span className="font-medium">{formatMin(effectiveDuration)}</span>
          </div>
        </div>

        {/* ✅ Range switch: Morgon / Eftermiddag / Kväll */}
        <div className="flex gap-2 mb-4">
          {(Object.keys(RANGES) as RangeKey[]).map((k) => {
            const active = k === range;
            return (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setRange(k);
                  setSelectedTime(null); // viktig: nollställ vald tid när man byter del av dagen
                }}
                className={`px-4 py-2 rounded-full border transition ${
                  active
                    ? "border-indigo-400 bg-indigo-50 text-indigo-900"
                    : "border-indigo-100 text-gray-900 hover:bg-indigo-50/60"
                }`}
              >
                {RANGES[k].label}
              </button>
            );
          })}
        </div>

        {/* ✅ Timeline för vald del av dagen */}
        <DayTimeline
          date={date}
          openHour={currentRange.openHour}
          closeHour={currentRange.closeHour}
          stepMin={15}
          pxPerMin={2}
          bookings={bookings}
          selectedTime={selectedTime}
          durationMin={effectiveDuration}
          onPickTime={(t) => setSelectedTime(t)}
        />

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setSelectedTime(null)}
            className="px-4 py-2 border border-rose-200 text-rose-700 rounded-full bg-white hover:bg-rose-50 transition"
          >
            Clear
          </button>

          <button
            type="button"
            disabled={!selectedTime || isSubmitting}
            onClick={handleConfirm}
            className="px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed btn-minimal text-sm font-semibold"
          >
            {isSubmitting ? "Booking..." : "Confirm booking"}
          </button>
        </div>

        {error && <p className="mt-3 text-sm text-rose-600" role="alert">{error}</p>}
        {statusMessage && (
          <p className="mt-3 text-sm text-emerald-600" role="status">
            {statusMessage}
          </p>
        )}

        <p className="text-xs text-black-500 mt-3">
          (UI only) Selected: {date} {selectedTime ?? "--:--"} for {formatMin(effectiveDuration)}
        </p>
        <p className="text-xs text-gray-500">
          Need to adjust? Change the date, duration, or day part above and pick another free slot.
        </p>
      </div>
    </div>
  );
}
