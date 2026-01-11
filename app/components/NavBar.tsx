"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../providers/AuthProvider";

const navLinks = [
  {
    href: "/#my-bookings",
    label: "Dashboard",
  },
  {
    href: "/book-a-resource",
    label: "Book",
  },
];

export default function NavBar() {
  const { user, logout, loading } = useAuth();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-white/60">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-400 flex items-center justify-center shadow-md btn-gradient logo-glow">
            <svg
              viewBox="0 0 48 48"
              className="w-7 h-7 text-white"
              role="img"
              aria-label="KitchenPeace logo"
            >
              <path
                d="M8 8c0-1.1.9-2 2-2s2 .9 2 2v12c0 2.2-1.8 4-4 4v8c0 1.1-.9 2-2 2s-2-.9-2-2V8c0-1.1.9-2 2-2s2 .9 2 2v7h0z"
                fill="currentColor"
                opacity="0.85"
              />
              <path
                d="M26 6c-1.1 0-2 .9-2 2v26.6a5.4 5.4 0 1 0 4 0V20h8c1.1 0 2-.9 2-2s-.9-2-2-2h-8v-8c0-1.1-.9-2-2-2z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900 leading-none">KitchenPeace</p>
            <p className="text-xs text-gray-500 leading-none mt-1">Share · Cook · Enjoy</p>
          </div>
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          {navLinks.map((link) => {
            const active =
              (link.href.startsWith("/#") && pathname === "/") || pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative overflow-hidden px-3 py-2 rounded-full transition ${
                  active ? "text-white" : "text-gray-700 hover:text-gray-900"
                }`}
              >
                <span
                  className={`absolute inset-0 rounded-full ${
                    active ? "bg-white/80 border border-rose-100" : "bg-transparent"
                  }`}
                />
                <span className={`relative ${active ? "text-rose-700" : ""}`}>{link.label}</span>
              </Link>
            );
          })}
          {!user && !loading && (
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-semibold btn-minimal"
            >
              Log in
            </Link>
          )}
          {user && (
            <div className="flex items-center gap-3">
              <span className="text-gray-700">Hi, {user.name}</span>
              <button
                type="button"
                onClick={logout}
                className="text-sm text-red-600 hover:text-red-700 underline"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
