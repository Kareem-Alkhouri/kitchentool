"use client";

import { useState } from "react";
import ResourceList from "../components/ResourceList";
import BookingForm from "../components/BookingForm";
import type { Resource } from "../lib/types";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BookAResourcePage() {
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white/80 border-b border-rose-100 px-6 py-4 backdrop-blur">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="flex items-center gap-2 text-rose-600 hover:text-rose-800 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-6 py-12 space-y-8">
        <section className="bg-white/95 rounded-3xl shadow-[0_15px_40px_rgba(244,114,182,0.15)] border border-rose-100 p-6">
          <h1 className="text-3xl font-semibold text-gray-900">Book a shared kitchen resource</h1>
          <p className="mt-2 text-gray-700">
            Follow the guided flow to choose the appliance that fits your task, review available
            time slots, and confirm the reservation. The UI highlights free times, blocks
            conflicting bookings, and lets you cancel anytime to stay in control.
          </p>
        </section>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="md:w-1/3">
            <ResourceList
              onSelectResource={setSelectedResource}
              selectedResource={selectedResource}
            />
          </div>
          <div className="md:w-2/3 space-y-6">
            {selectedResource ? (
              <BookingForm resource={selectedResource} />
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center h-full flex flex-col justify-center">
                <h2 className="text-3xl font-semibold text-gray-900 mb-2">Select a Resource</h2>
                <p className="text-gray-600">Choose a resource from the left to start booking.</p>
              </div>
            )}
            <aside className="bg-gradient-to-br from-rose-50 via-pink-50 to-indigo-50 border border-rose-100 rounded-3xl p-6 text-left text-gray-800 shadow-inner">
              <h3 className="text-xl font-semibold text-rose-800">Design heuristics in action</h3>
              <ul className="list-disc list-inside mt-3 space-y-1 text-sm text-gray-700">
                <li>Consistent labels and icons make recognition faster than recall.</li>
                <li>Timeline feedback shows system status and prevents double-booking errors.</li>
                <li>Clear instructions, inline success/error states, and cancel controls support user autonomy.</li>
                <li>Short paragraphs and contextual help keep memory load low.</li>
              </ul>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
