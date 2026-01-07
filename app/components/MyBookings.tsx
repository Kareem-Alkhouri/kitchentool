"use client";

import { useEffect, useState } from "react";

type Booking = {
  id: string;
  resourceId: string;
  start: string;
  end: string;
  durationMinutes: number;
  userId: string;
};

function fmt(dt: string) {
  const d = new Date(dt);
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function MyBookings() {
  const [userId, setUserId] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ✅ Körs bara i browsern → ingen hydration mismatch
  useEffect(() => {
    const existing = localStorage.getItem("userId");
    if (existing) {
      setUserId(existing);
      return;
    }
    const id = crypto.randomUUID();
    localStorage.setItem("userId", id);
    setUserId(id);
  }, []);

  async function load(uid: string) {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`/api/bookings?userId=${encodeURIComponent(uid)}`, {
        cache: "no-store",
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Request failed (${res.status})`);
      }

      const data = await res.json();
      const list = (data.bookings ?? []) as Booking[];

      list.sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
      setBookings(list);
    } catch (e: any) {
      setError(e?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  // När userId finns → hämta bokningar
  useEffect(() => {
    if (!userId) return;
    load(userId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-8">
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="text-xl font-semibold text-black">My bookings</h2>

        <button
          type="button"
          disabled={!userId}
          onClick={() => userId && load(userId)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-black hover:bg-gray-50 disabled:opacity-50"
        >
          Refresh
        </button>
      </div>

      {/* ✅ Rendera inte userId förrän den finns */}
      {userId ? (
        <p className="text-xs text-gray-600 mb-4">
          Your userId (local): <span className="font-mono">{userId}</span>
        </p>
      ) : (
        <p className="text-xs text-gray-600 mb-4">Loading user…</p>
      )}

      {loading && <p className="text-gray-700">Loading…</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && bookings.length === 0 && (
        <p className="text-gray-700">No bookings yet.</p>
      )}

      {!loading && !error && bookings.length > 0 && (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2"
            >
              <div>
                <div className="text-black font-medium">{b.resourceId}</div>
                <div className="text-gray-700 text-sm">
                  {fmt(b.start)} → {fmt(b.end)}
                </div>
              </div>
              <div className="text-gray-700 text-sm">
                Duration: <span className="font-medium">{b.durationMinutes} min</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
