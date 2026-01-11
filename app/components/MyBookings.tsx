"use client";

import { ArrowLeft, Calendar, Clock, Trash2, Flame, ChefHat, Microwave, AlertTriangle, CheckCircle2 } from 'lucide-react';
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
