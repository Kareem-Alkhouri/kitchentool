"use client";

import { ArrowLeft, Calendar, Clock, Trash2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { Student, Booking, Resource } from "../lib/types";
import { useState } from 'react';
import Link from 'next/link';
import Header from "./Header";

interface MyBookingsProps {
  student: Student;
  bookings: Booking[];
  allBookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onUpdateBooking: (bookingId: string, updates: Partial<Booking>) => void;
}

const RESOURCE_NAMES: Record<Resource, string> = {
  "stove-1": "Stove 1",
  "stove-2": "Stove 2",
  "oven-1": "Oven 1",
  "oven-2": "Oven 2",
  microwave: "Microwave",
  "entire-kitchen": "Entire Kitchen",
};

export default function MyBookings({ student, bookings, allBookings, onCancelBooking, onUpdateBooking }: MyBookingsProps) {
  const [confirming, setConfirming] = useState<string | null>(null);

  const handleCancel = (id: string) => {
    if (!confirming) {
      setConfirming(id);
      return;
    }
    onCancelBooking(id);
    setConfirming(null);
  };

  const markClean = (id: string, wasClean: boolean) => {
    onUpdateBooking(id, { cleanlinessReported: true, wasClean });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header>
        <div className="text-sm text-gray-700">Hello, {student.name}</div>
      </Header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center text-indigo-600 hover:underline">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Link>
        </div>

        <h2 className="text-3xl font-semibold text-gray-900 mb-4">My Bookings</h2>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">You have no bookings.</div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-md bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-800">
                    {RESOURCE_NAMES[b.resource]}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{RESOURCE_NAMES[b.resource]}</div>
                    <div className="text-sm text-gray-600 flex items-center gap-3">
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {b.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {b.startTime} - {b.endTime}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCancel(b.id)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-red-50 text-red-700 border border-red-100 hover:bg-red-100"
                  >
                    <Trash2 className="w-4 h-4" /> {confirming === b.id ? 'Confirm' : 'Cancel'}
                  </button>

                  <button
                    type="button"
                    onClick={() => markClean(b.id, true)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-green-50 text-green-700 border border-green-100 hover:bg-green-100"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Mark as clean
                  </button>

                  <button
                    type="button"
                    onClick={() => markClean(b.id, false)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-yellow-50 text-yellow-700 border border-yellow-100 hover:bg-yellow-100"
                  >
                    <AlertTriangle className="w-4 h-4" /> Report dirty
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
