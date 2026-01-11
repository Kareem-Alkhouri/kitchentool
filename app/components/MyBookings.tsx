"use client";

import { ArrowLeft, Calendar, Clock, Trash2, Flame, ChefHat, Microwave, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { Student, Booking, Resource } from "../lib/types";
import { useState } from 'react';

import Link from 'next/link';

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
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [reportingBookingId, setReportingBookingId] = useState<string | null>(null);

  const handleCancelClick = (bookingId: string) => {
    setCancellingId(bookingId);
  };

  const confirmCancel = (bookingId: string) => {
    onCancelBooking(bookingId);
    setCancellingId(null);
  };

  // Find the previous booking for the same resource
  const findPreviousBooking = (currentBooking: Booking): Booking | null => {
    const currentDateTime = new Date(`${currentBooking.date}T${currentBooking.startTime}`);
    
    // Find all bookings for the same resource that ended before or at the current booking's start time
    const previousBookings = allBookings.filter(b => {
      if (b.resource !== currentBooking.resource) return false;
      if (b.id === currentBooking.id) return false;
      
      const bookingEndDateTime = new Date(`${b.date}T${b.endTime}`);
      return bookingEndDateTime <= currentDateTime;
    });

    // Sort by end time descending and get the most recent one
    previousBookings.sort((a, b) => {
      const aEnd = new Date(`${a.date}T${a.endTime}`).getTime();
      const bEnd = new Date(`${b.date}T${b.endTime}`).getTime();
      return bEnd - aEnd;
    });

    return previousBookings[0] || null;
  };

  const handleCleanlinessResponse = (bookingId: string, wasClean: boolean) => {
    if (wasClean) {
      // Kitchen was clean, just mark it as reported
      onUpdateBooking(bookingId, {
        cleanlinessReported: true,
        wasClean: true,
      });
    } else {
      // Kitchen was not clean, show report form
      setReportingBookingId(bookingId);
    }
  };

  const handleSubmitReport = (bookingId: string) => {
    const currentBooking = bookings.find(b => b.id === bookingId);
    if (!currentBooking) return;

    const previousBooking = findPreviousBooking(currentBooking);
    
    onUpdateBooking(bookingId, {
      cleanlinessReported: true,
      wasClean: false,
      reportedBookingId: previousBooking?.id,
    });

    setReportingBookingId(null);
  };

  // Sort bookings by date and time
  const sortedBookings = [...bookings].sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) return dateCompare;
    return a.startTime.localeCompare(b.startTime);
  });

  // Separate bookings into categories
  const now = new Date();
  const upcomingBookings = sortedBookings.filter(booking => {
    const bookingDateTime = new Date(`${booking.date}T${booking.startTime}`);
    return bookingDateTime >= now;
  });

  const recentlyEndedBookings = sortedBookings.filter(booking => {
    const bookingEndDateTime = new Date(`${booking.date}T${booking.endTime}`);
    const hoursSinceEnd = (now.getTime() - bookingEndDateTime.getTime()) / (1000 * 60 * 60);
    return bookingEndDateTime < now && hoursSinceEnd <= 24 && !booking.cleanlinessReported;
  });

  const pastBookings = sortedBookings.filter(booking => {
    const bookingEndDateTime = new Date(`${booking.date}T${booking.endTime}`);
    const hoursSinceEnd = (now.getTime() - bookingEndDateTime.getTime()) / (1000 * 60 * 60);
    return bookingEndDateTime < now && (hoursSinceEnd > 24 || booking.cleanlinessReported);
  });

  const getResourceIcon = (resource: Resource) => {
    if (resource === 'entire-kitchen') {
      return <ChefHat className="w-5 h-5 text-indigo-600" />;
    }
    if (resource === 'microwave') {
      return <Microwave className="w-5 h-5 text-purple-600" />;
    }
    if (resource.startsWith('oven')) {
      return (
        <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth="2"/>
          <line x1="4" y1="9" x2="20" y2="9" strokeWidth="2"/>
          <circle cx="8" cy="6.5" r="0.5" fill="currentColor"/>
          <circle cx="12" cy="6.5" r="0.5" fill="currentColor"/>
          <circle cx="16" cy="6.5" r="0.5" fill="currentColor"/>
        </svg>
      );
    }
    return <Flame className="w-5 h-5 text-orange-600" />;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatDuration = (hours: number) => {
    if (hours < 1) {
      const minutes = Math.round(hours * 60);
      return `${minutes} min`;
    }
    if (hours === Math.floor(hours)) {
      return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
    }
    const wholeHours = Math.floor(hours);
    const minutes = Math.round((hours - wholeHours) * 60);
    return `${wholeHours}h ${minutes}min`;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <ChefHat className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">KitchenPeace</h1>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">My Bookings</h1>
          <p className="text-gray-600">
            View and manage your kitchen reservations
          </p>
        </div>

        {/* Recently Ended Bookings - Need Cleanliness Report */}
        {recentlyEndedBookings.length > 0 && (
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4">Recently Completed - Action Required</h2>
            <div className="space-y-4">
              {recentlyEndedBookings.map((booking) => {
                const previousBooking = findPreviousBooking(booking);
                const isReporting = reportingBookingId === booking.id;
                
                return (
                  <div
                    key={booking.id}
                    className="bg-yellow-50 border-2 border-yellow-300 rounded-xl shadow-sm p-6"
                  >
                    <div className="flex gap-4 mb-4">
                      <div className="bg-yellow-100 p-3 rounded-lg h-fit">
                        {getResourceIcon(booking.resource)}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-gray-900 mb-2">
                          {RESOURCE_NAMES[booking.resource]}
                        </h3>
                        
                        <div className="space-y-2 text-gray-600">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(booking.date)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{booking.startTime} - {booking.endTime} ({formatDuration(booking.duration)})</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {!isReporting ? (
                      <div className="bg-white border border-yellow-300 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-gray-900 mb-3">
                          <AlertTriangle className="w-5 h-5 text-yellow-600" />
                          <span>Was the kitchen clean when you arrived?</span>
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleCleanlinessResponse(booking.id, true)}
                            className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2"
                          >
                            <CheckCircle2 className="w-5 h-5" />
                            Yes, it was clean
                          </button>
                          <button
                            onClick={() => handleCleanlinessResponse(booking.id, false)}
                            className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center gap-2"
                          >
                            <AlertTriangle className="w-5 h-5" />
                            No, it was messy
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white border border-red-300 rounded-lg p-4">
                        <h4 className="text-gray-900 mb-3">Report Messy Kitchen</h4>
                        {previousBooking ? (
                          <div className="mb-4">
                            <p className="text-gray-700 mb-2">
                              The previous user was:
                            </p>
                            <div className="bg-gray-100 rounded-lg p-3">
                              <p className="text-gray-900">{previousBooking.studentName}</p>
                              <p className="text-gray-600">ID: {previousBooking.studentId}</p>
                              <p className="text-gray-600">
                                Used {RESOURCE_NAMES[previousBooking.resource]} on {formatDate(previousBooking.date)} at {previousBooking.startTime}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="mb-4 p-3 bg-gray-100 rounded-lg">
                            <p className="text-gray-600">No previous booking found for this resource.</p>
                          </div>
                        )}
                        <div className="flex gap-3">
                          <button
                            onClick={() => setReportingBookingId(null)}
                            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleSubmitReport(booking.id)}
                            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                          >
                            Submit Report
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Upcoming Bookings */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-4">Upcoming Bookings</h2>
          
          {upcomingBookings.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 mb-1">You have no bookings yet</p>
              <p className="text-gray-500">
                Create a new booking to get started.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4 flex-1">
                      <div className="bg-gray-100 p-3 rounded-lg h-fit">
                        {getResourceIcon(booking.resource)}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-gray-900 mb-2">
                          {RESOURCE_NAMES[booking.resource]}
                        </h3>
                        
                        <div className="space-y-2 text-gray-600">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(booking.date)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{booking.startTime} - {booking.endTime} ({formatDuration(booking.duration)})</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      {cancellingId === booking.id ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => setCancellingId(null)}
                            className="px-3 py-2 text-gray-600 hover:text-gray-900 transition"
                          >
                            No
                          </button>
                          <button
                            onClick={() => confirmCancel(booking.id)}
                            className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                          >
                            Yes, Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleCancelClick(booking.id)}
                          className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Past Bookings */}
        {pastBookings.length > 0 && (
          <div>
            <h2 className="text-gray-900 mb-4">Past Bookings</h2>
            <div className="space-y-4">
              {pastBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 opacity-60"
                >
                  <div className="flex gap-4">
                    <div className="bg-gray-100 p-3 rounded-lg h-fit">
                      {getResourceIcon(booking.resource)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-gray-900 mb-2">
                            {RESOURCE_NAMES[booking.resource]}
                          </h3>
                          
                          <div className="space-y-2 text-gray-600">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>{formatDate(booking.date)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              <span>{booking.startTime} - {booking.endTime}</span>
                            </div>
                          </div>
                        </div>
                        {booking.cleanlinessReported && (
                          <div className="flex items-center gap-2">
                            {booking.wasClean ? (
                              <div className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Clean</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 text-red-600 bg-red-50 px-3 py-1 rounded-full">
                                <AlertTriangle className="w-4 h-4" />
                                <span>Reported</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
