import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600 mb-8">
          Book kitchen resources and manage your reservations
        </p>

        <div className="flex gap-3">
          <Link
            href="/book-a-resource"
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Book a Resource
          </Link>

          <Link
            href="/my-bookings"
            className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            My Bookings
          </Link>
        </div>
      </div>
    </main>
  );
}
