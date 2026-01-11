"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../providers/AuthProvider";

export default function LoginPage() {
  const { login, user } = useAuth();
  const router = useRouter();
  const [name, setName] = useState(user?.name ?? "");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }
    login(name.trim());
    router.push("/");
  }

  return (
    <main className="max-w-lg mx-auto px-6 py-16">
      <div className="bg-white/95 rounded-3xl shadow-[0_15px_50px_rgba(244,114,182,0.2)] border border-rose-100 p-8">
        <h1 className="text-3xl font-bold text-gray-900">Log in to KitchenPeace</h1>
        <p className="text-gray-600 mt-2">
          Your bookings stay tied to this device. Use any display name to keep control of your slots.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Display name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-2xl border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="e.g., Jamie L."
            />
          </label>
          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full py-3 text-center font-semibold btn-minimal"
          >
            Continue
          </button>
        </form>
      </div>
    </main>
  );
}
