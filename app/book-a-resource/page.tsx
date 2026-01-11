"use client";

import { useState } from "react";
import ResourceList from "../components/ResourceList";
import BookingForm from "../components/BookingForm";
import type { Resource } from "../lib/types";
import { ArrowLeft, ChefHat } from "lucide-react";
import Link from "next/link";

export default function BookAResourcePage() {
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <ChefHat className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">KitchenPeace</h1>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3">
            <ResourceList
              onSelectResource={setSelectedResource}
              selectedResource={selectedResource}
            />
          </div>
          <div className="md:w-2/3">
            {selectedResource ? (
              <BookingForm resource={selectedResource} />
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center h-full flex flex-col justify-center">
                <h2 className="text-3xl font-semibold text-gray-900 mb-2">Select a Resource</h2>
                <p className="text-gray-600">Choose a resource from the left to start booking.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
