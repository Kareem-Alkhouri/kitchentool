 "use client";

import Link from "next/link";
import MyBookings from "./components/MyBookings";
import { useAuth } from "./providers/AuthProvider";

const cards = [
  {
    title: "Notifications features",
    body: "Inline success/error states show system status the moment it changes.",
    wrapperClass: "bg-white/90 border border-rose-100 shadow-[0_10px_30px_rgba(244,114,182,0.15)]",
  },
  {
    title: "You’re in control",
    body: "Cancel anytime with one tap and instantly free the spot for others.",
    wrapperClass: "bg-white/90 border border-indigo-100 shadow-[0_10px_30px_rgba(99,102,241,0.12)]",
  },
];

export default function Home() {
  const { user } = useAuth();
  return (
    <main className="max-w-6xl mx-auto px-6 py-16 space-y-10">
      <section className="bg-white/90 backdrop-blur border border-rose-100 rounded-3xl p-10 shadow-[0_20px_60px_rgba(244,114,182,0.15)] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-pink-200 blur-3xl opacity-60" />
          <div className="absolute -bottom-6 left-10 w-40 h-40 bg-indigo-200 blur-3xl opacity-50" />
        </div>
        <div className="relative z-10">
          {user && (
            <p className="uppercase tracking-widest text-sm text-indigo-500 font-semibold">
              Welcome back, {user.name}
            </p>
          )}
          <h1 className="text-5xl font-black text-gray-900 mt-3">KitchenPeace</h1>
          <p className="text-gray-700 mt-4 max-w-2xl text-lg">
            Manage your shared kitchen bookings with an easy dashboard, book, do your task and don&apos;t
            forget to clean after you!
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/book-a-resource"
              className="inline-flex items-center justify-center px-8 py-4 btn-minimal text-base font-semibold"
            >
              Book a resource
            </Link>
            {!user && (
              <Link
                href="/login"
                className="inline-flex items-center px-6 py-3 text-sm text-rose-800 bg-white/80 rounded-full shadow border border-rose-200 hover:bg-white transition"
              >
                Log in to access your dashboard →
              </Link>
            )}
            {user && (
              <button
                type="button"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold btn-minimal btn-shield text-rose-700"
                aria-live="polite"
              >
                <span className="animate-pulse text-yellow-500">⚡</span>
                Double booking prevention is always on
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`rounded-2xl p-6 ${card.wrapperClass}`}
          >
            <h3 className="text-xl font-semibold text-gray-900">{card.title}</h3>
            <p className="text-gray-700 mt-2 text-sm">{card.body}</p>
          </div>
        ))}
      </section>

      {user ? (
        <section
          id="my-bookings"
          className="bg-white/80 border border-rose-100 rounded-3xl shadow-[0_20px_60px_rgba(79,70,229,0.1)] p-8"
        >
          <MyBookings />
        </section>
      ) : (
        <section
          id="my-bookings"
          className="bg-white/80 border border-dashed border-rose-200 rounded-3xl shadow-inner p-8 text-center text-gray-700"
        >
          <p className="text-lg font-semibold">Log in to see and manage your bookings.</p>
          <p className="mt-2">
            Your personalized schedule, cancellation controls, and activity feed appear here once
            you {`'`}re signed in.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-6 py-3 mt-6 btn-minimal font-semibold"
          >
            Log in
          </Link>
        </section>
      )}
    </main>
  );
}
