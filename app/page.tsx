import Link from "next/link";
import MyBookings from "./components/MyBookings";

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-5xl font-bold text-black">Dashboard</h1>
      <p className="text-gray-700 mt-3">
        Book kitchen resources and manage your reservations
      </p>

      <div className="mt-8">
        <Link
          href="/book-a-resource"
          className="inline-flex items-center justify-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Book a Resource
        </Link>
      </div>

      {/*HÄR VISAS “MY BOOKINGS” */}
      <MyBookings />
    </main>
  );
}
