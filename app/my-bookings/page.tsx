"use client";

import { useRouter } from "next/navigation";
import MyBookings from "../components/MyBookings";
import type { Booking, Student } from "../lib/types";

// Mock data, replace with actual data fetching
const mockStudent: Student = {
  id: "123",
  name: "John Doe",
};

const mockBookings: Booking[] = [
  {
    id: "1",
    studentId: "123",
    studentName: "John Doe",
    resource: "stove-1",
    date: "2025-12-20",
    startTime: "10:00",
    endTime: "11:00",
    duration: 1,
    cleanlinessReported: false,
  },
  {
    id: "2",
    studentId: "123",
    studentName: "John Doe",
    resource: "entire-kitchen",
    date: "2025-12-22",
    startTime: "14:00",
    endTime: "17:00",
    duration: 3,
    cleanlinessReported: true,
    wasClean: true,
  },
  {
    id: "3",
    studentId: "456",
    studentName: "Jane Smith",
    resource: "stove-1",
    date: "2025-12-20",
    startTime: "09:00",
    endTime: "10:00",
    duration: 1,
    cleanlinessReported: true,
    wasClean: true,
  },
];

export default function MyBookingsPage() {
  const router = useRouter();

  const handleCancelBooking = (bookingId: string) => {
    // Implement booking cancellation logic
    console.log("Cancel booking:", bookingId);
  };

  const handleUpdateBooking = (bookingId: string, updates: Partial<Booking>) => {
    // Implement booking update logic
    console.log("Update booking:", bookingId, updates);
  };

  const handleBack = () => {
    router.push("/");
  };

  return (
    <MyBookings
      student={mockStudent}
      bookings={mockBookings.filter((b) => b.studentId === mockStudent.id)}
      allBookings={mockBookings}
      onCancelBooking={handleCancelBooking}
      onUpdateBooking={handleUpdateBooking}
      onBack={handleBack}
    />
  );
}
