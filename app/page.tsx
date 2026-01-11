"use client";

import Link from "next/link";
import { ChefHat, Calendar, Book, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { getCurrentUser, clearCurrentUser } from "./lib/storage";
import { useRouter } from "next/navigation";

export default function Home() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const handleLogout = () => {
    clearCurrentUser();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <ChefHat className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">KitchenPeace</h1>
          </div>
          {user && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Welcome to Your Kitchen Booking System
          </h2>
          <p className="text-lg text-gray-600">
            Easily book and manage kitchen resources for your culinary needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Book a Resource Card */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Calendar className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Book a Resource</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Find and reserve available kitchen resources like stoves, ovens, or the entire kitchen.
              </p>
              <Link
                href="/book-a-resource"
                className="inline-block w-full text-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                Start Booking
              </Link>
            </div>
          </div>

          {/* My Bookings Card */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Book className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">My Bookings</h3>
              </div>
              <p className="text-gray-600 mb-6">
                View, manage, or cancel your existing bookings and see your reservation history.
              </p>
              <Link
                href="/my-bookings"
                className="inline-block w-full text-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
              >
                View My Bookings
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}