"use client";

import { useSearchParams, useRouter } from "next/navigation";
import type { Resource } from "../lib/types";

const TITLES: Record<Resource, string> = {
  "stove-1": "Stove 1",
  "stove-2": "Stove 2",
  "oven-1": "Oven 1",
  "oven-2": "Oven 2",
  microwave: "Microwave",
  "entire-kitchen": "Entire Kitchen",
};

export default function BookPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const resource = sp.get("resource") as Resource | null;

  if (!resource) {
    return (
      <main className="p-10">
        <p className="text-red-600">Missing resource. Go back and select one.</p>
        <button
          onClick={() => router.push("/")}
          className="mt-4 px-4 py-2 bg-gray-900 text-white rounded-lg"
        >
          Back
        </button>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => router.push("/")}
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

        {/* Här kan du klistra in din nästa Figma-komponent sen */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-700">
            (Placeholder) Booking form for: <b>{resource}</b>
          </p>
        </div>
      </main>
    </div>
  );
}
