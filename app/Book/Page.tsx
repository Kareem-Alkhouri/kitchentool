"use client";

import { useRouter, useSearchParams } from "next/navigation";
import BookingForm from "../components/BookingForm";
import type { Resource } from "../lib/types";

const TITLES: Record<Resource, string> = {
  "stove-1": "Stove 1",
  "stove-2": "Stove 2",
  "oven-1": "Oven 1",
  "oven-2": "Oven 2",
  microwave: "Microwave",
  "entire-kitchen": "Entire Kitchen",
};

function isResource(x: string | null): x is Resource {
  return (
    x === "stove-1" ||
    x === "stove-2" ||
    x === "oven-1" ||
    x === "oven-2" ||
    x === "microwave" ||
    x === "entire-kitchen"
  );
}

export default function BookPage() {
  const router = useRouter();
  const sp = useSearchParams();

  const r = sp.get("resource");
  if (!isResource(r)) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <button
            onClick={() => router.push("/resources")}
            className="text-gray-600 hover:text-gray-900 transition"
          >
            ← Back to Resources
          </button>

          <h1 className="text-2xl font-semibold text-gray-900 mt-8">
            Missing/invalid resource
          </h1>
          <p className="text-gray-600 mt-2">
            Go back and select a resource again.
          </p>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => router.push("/resources")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
          >
            ← Back to Resources
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-semibold text-gray-900 mb-2">
            Book {TITLES[r]}
          </h1>
          <p className="text-gray-600">
            Select a date, duration, and time for your booking
          </p>
        </div>

        <BookingForm resource={r} />
      </main>
    </div>
  );
}
