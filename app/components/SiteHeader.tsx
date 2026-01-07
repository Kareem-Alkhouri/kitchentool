"use client";

import Link from "next/link";
import { ChefHat } from "lucide-react";
import { useEffect, useState } from "react";
import { getCurrentUser, clearCurrentUser } from "../lib/storage";
import { useRouter } from "next/navigation";

export default function SiteHeader() {
  const [user, setUser] = useState<{ id: string; name: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    setUser(getCurrentUser());
    const handler = () => setUser(getCurrentUser());
    window.addEventListener("kp_user_changed", handler);
    return () => window.removeEventListener("kp_user_changed", handler);
  }, []);

  const signOut = () => {
    clearCurrentUser();
    setUser(null);
    router.push("/login");
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <ChefHat className="w-8 h-8 text-indigo-600" />
          <Link href="/" className="text-2xl font-bold text-gray-900">
            KitchenPeace
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/book-a-resource" className="text-gray-700 hover:text-gray-900">
            Book
          </Link>
          <Link href="/my-bookings" className="text-gray-700 hover:text-gray-900">
            My bookings
          </Link>
          {user ? (
            <div className="group inline-flex items-center">
              <div className="text-sm text-gray-700 cursor-default px-2 py-1">{user.name}</div>
              <button
                onClick={signOut}
                className="ml-2 opacity-0 group-hover:opacity-100 transition text-sm text-red-600 pointer-events-none group-hover:pointer-events-auto"
              >
                Sign out
              </button>
            </div>
          ) : (
            <Link href="/login" className="text-gray-700 hover:text-gray-900">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
