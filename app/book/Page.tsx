"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { Resource, Booking } from "../lib/types";

const TITLES: Record<Resource, string> = {
  "stove-1": "Stove 1",
  "stove-2": "Stove 2",
  "oven-1": "Oven 1",
  "oven-2": "Oven 2",
  microwave: "Microwave",
  "entire-kitchen": "Entire Kitchen",
};

const BOOKINGS_STORAGE_KEY = "kitchenpeace-bookings";

// helper to compute end time as HH:mm
function addHoursToTime(timeStr: string, hours: number): string {
  const [hStr, mStr] = timeStr.split(":");
  const date = new Date();
  date.setHours(parseInt(hStr || "0", 10), parseInt(mStr || "0", 10), 0, 0);
  date.setHours(date.getHours() + hours);
  const h = date.getHours().toString().padStart(2, "0");
  const m = date.getMinutes().toString().padStart(2, "0");
  return `${h}:${m}`;
}

export default function BookPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const resource = sp.get("resource") as Resource | null;

  // demo "logged in" student
  const studentId = "s123456";
  const studentName = "Demo Student";

  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [duration, setDuration] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);

  if (!resource) {
    return (
      <main className="p-10">
        <p className="text-red-600">Missing resource. Go back and select one.</p>
        <button
          onClick={() => router.push("/bookings")}
          className="mt-4 px-4 py-2 bg-gray-900 text-white rounded-lg"
        >
          Back
        </button>
      </main>
    );
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!date || !startTime || !duration) {
      setError("Please fill in date, start time and duration.");
      return;
    }

    const endTime = addHoursToTime(startTime, duration);

    const newBooking: Booking = {
      id: (crypto.randomUUID && crypto.randomUUID()) || Date.now().toString(),
      studentId,
      studentName,
      resource,
      date,        // YYYY-MM-DD from input
      startTime,   // HH:mm
      endTime,     // computed
      duration,
      cleanlinessReported: false,
      wasClean: undefined,
      reportedBookingId: null,
    };

    if (typeof window !== "undefined") {
      try {
        const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
        const existing: Booking[] = raw ? JSON.parse(raw) : [];
        const updated = [...existing, newBooking];
        window.localStorage.setItem(
          BOOKINGS_STORAGE_KEY,
          JSON.stringify(updated)
        );
      } catch (err) {
        console.error("Failed to save booking", err);
        setError("Could not save booking. Try again.");
        return;
      }
    }

    // go to My Bookings page
    router.push("/my-bookings");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => router.push("/bookings")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
          >
            ← Back to Resources
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">
          Book {TITLES[resource]}
        </h1>
        <p className="text-gray-600 mb-8">
          Select a date, duration, and time for your booking
        </p>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-700 mb-4">
            You are about to book: <b>{TITLES[resource]}</b>
          </p>

          {error && (
            <p className="mb-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Date</label>
              <input
                type="date"
                className="border rounded-lg px-3 py-2 w-full"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Start time
                </label>
                <input
                  type="time"
                  className="border rounded-lg px-3 py-2 w-full"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Duration (hours)
                </label>
                <input
                  type="number"
                  min={1}
                  max={3}
                  className="border rounded-lg px-3 py-2 w-full"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 px-4 py-2 bg-gray-900 text-white rounded-lg"
            >
              Confirm booking
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
