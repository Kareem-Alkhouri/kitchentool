"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import MyBookings from "../components/MyBookings";
import type { Booking, Student } from "../lib/types";

const BOOKINGS_STORAGE_KEY = "kitchenpeace-bookings";

export default function MyBookingsPage() {
  const router = useRouter();

  // All bookings in the corridor
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Fake "logged in" student for now
  const currentStudent: Student = {
    id: "s123456",
    name: "Demo Student",
  };

  // Load bookings from localStorage when the component mounts
  useEffect(() => {
  if (typeof window === "undefined") return;

  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return;

    const parsed = JSON.parse(raw) as Booking[];
    setBookings(parsed);
  } catch (error) {
    console.error("Failed to load bookings", error);
  }
}, [setBookings]);


  // Cancel -> remove booking + save to localStorage
  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => {
      const updated = prev.filter((b) => b.id !== bookingId);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(
          BOOKINGS_STORAGE_KEY,
          JSON.stringify(updated)
        );
      }
      return updated;
    });
  };

  // Update -> modify booking + save to localStorage
  const handleUpdateBooking = (bookingId: string, updates: Partial<Booking>) => {
    setBookings((prev) => {
      const updated = prev.map((b) =>
        b.id === bookingId ? { ...b, ...updates } : b
      );
      if (typeof window !== "undefined") {
        window.localStorage.setItem(
          BOOKINGS_STORAGE_KEY,
          JSON.stringify(updated)
        );
      }
      return updated;
    });
  };

  // Only show bookings that belong to the current student in the main list
  const myBookings = bookings.filter(
    (b) => b.studentId === currentStudent.id
  );

  return (
    <MyBookings
      student={currentStudent}
      bookings={myBookings}
      allBookings={bookings}
      onCancelBooking={handleCancelBooking}
      onUpdateBooking={handleUpdateBooking}
      onBack={() => router.push("/")}
    />
  );
}
