"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import MyBookings from "../components/MyBookings";
import type { Booking, Student } from "../lib/types";
import { getCurrentUser, getAllBookings, removeBooking, updateBooking } from "../lib/storage";

export default function MyBookingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<Student | null>(null);
  const [all, setAll] = useState<Booking[]>([]);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u) {
      router.push("/login");
      return;
    }
    setUser(u);
    setAll(getAllBookings());
  }, [router]);

  const handleCancelBooking = (bookingId: string) => {
    removeBooking(bookingId);
    setAll(getAllBookings());
  };

  const handleUpdateBooking = (bookingId: string, updates: Partial<Booking>) => {
    updateBooking(bookingId, updates);
    setAll(getAllBookings());
  };

  if (!user) return null;

  return (
    <MyBookings
      student={user}
      bookings={all.filter((b) => b.studentId === user.id)}
      allBookings={all}
      onCancelBooking={handleCancelBooking}
      onUpdateBooking={handleUpdateBooking}
    />
  );
}
