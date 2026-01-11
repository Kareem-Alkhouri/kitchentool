"use client";

import { useCallback, useEffect, useState } from "react";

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
  const [status, setStatus] = useState<string | null>(null);
  const [cancelingId, setCancelingId] = useState<string | null>(null);

  //  Körs bara i browsern → ingen hydration mismatch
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

  const load = useCallback(async (uid: string) => {
    try {
      setLoading(true);
      setError(null);
      setStatus(null);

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
    } catch (e) {
      const message = e instanceof Error ? e.message : "Something went wrong";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  async function cancelBooking(id: string) {
    if (!userId) return;
    setCancelingId(id);
    setStatus(null);
    setError(null);

    try {
      const res = await fetch(`/api/bookings?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Failed to cancel (${res.status})`);
      }

      setStatus("Booking removed. The slot is now available to others.");
      await load(userId);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Could not cancel booking";
      setError(message);
    } finally {
      setCancelingId(null);
    }
  }

  // När userId finns → hämta bokningar
  useEffect(() => {
    if (!userId) return;
    load(userId);
  }, [userId, load]);

  return (
    <div className="bg-white/95 rounded-3xl shadow-[0_15px_40px_rgba(244,114,182,0.15)] border border-rose-100 p-6 mt-8">
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="text-2xl font-semibold text-gray-900">My bookings</h2>

        <button
          type="button"
          disabled={!userId}
          onClick={() => userId && load(userId)}
          className="px-3 py-2 border border-rose-200 rounded-full text-rose-700 hover:bg-rose-50 disabled:opacity-50"
        >
          Refresh
        </button>
      </div>

      {/*Rendera inte userId förrän den finns */}
      {userId ? (
        <p className="text-xs text-gray-600 mb-4">
          Your userId (local): <span className="font-mono">{userId}</span>
        </p>
      ) : (
        <p className="text-xs text-gray-600 mb-4">Loading user…</p>
      )}

      {loading && <p className="text-gray-700">Loading…</p>}
      {error && (
        <p className="text-rose-600" role="alert">
          {error}
        </p>
      )}
      {status && (
        <p className="text-emerald-600" role="status">
          {status}
        </p>
      )}

      {!loading && !error && bookings.length === 0 && (
        <p className="text-gray-700">No bookings yet.</p>
      )}

      {!loading && !error && bookings.length > 0 && (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="border border-rose-100 rounded-2xl p-4 bg-rose-50/50 flex flex-col md:flex-row md:items-center md:justify-between gap-2 shadow-inner"
            >
              <div>
                <div className="text-gray-900 font-medium">{b.resourceId}</div>
                <div className="text-gray-700 text-sm">
                  {fmt(b.start)} → {fmt(b.end)}
                </div>
              </div>
              <div className="flex flex-col items-start md:items-end gap-1">
                <div className="text-gray-700 text-sm">
                  Duration: <span className="font-medium">{b.durationMinutes} min</span>
                </div>
                <button
                  type="button"
                  onClick={() => cancelBooking(b.id)}
                  disabled={cancelingId === b.id}
                  className="text-sm text-rose-600 hover:text-rose-700 underline disabled:opacity-50"
                >
                  {cancelingId === b.id ? "Cancelling…" : "Cancel booking"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
