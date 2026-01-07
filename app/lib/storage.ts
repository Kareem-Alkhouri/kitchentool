"use client";

import type { Student, Booking } from "./types";

const USER_KEY = "kp_user";
const BOOKINGS_KEY = "kp_bookings";

export function getCurrentUser(): Student | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) as Student : null;
  } catch (e) {
    return null;
  }
}

export function setCurrentUser(user: Student) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  try {
    window.dispatchEvent(new Event("kp_user_changed"));
  } catch (e) {}
}

export function clearCurrentUser() {
  localStorage.removeItem(USER_KEY);
  try {
    window.dispatchEvent(new Event("kp_user_changed"));
  } catch (e) {}
}

export function getAllBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    return raw ? (JSON.parse(raw) as Booking[]) : [];
  } catch (e) {
    return [];
  }
}

export function saveAllBookings(bookings: Booking[]) {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

export function addBooking(b: Booking) {
  const all = getAllBookings();
  all.push(b);
  saveAllBookings(all);
}

export function updateBooking(id: string, updates: Partial<Booking>) {
  const all = getAllBookings();
  const idx = all.findIndex((x) => x.id === id);
  if (idx === -1) return;
  all[idx] = { ...all[idx], ...updates };
  saveAllBookings(all);
}

export function removeBooking(id: string) {
  const all = getAllBookings();
  const filtered = all.filter((x) => x.id !== id);
  saveAllBookings(filtered);
}

export function generateId(prefix = "b") {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export type { Student, Booking };
