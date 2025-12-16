"use client";

import { ArrowLeft, Flame, ChefHat, Calendar } from "lucide-react";
import type { Resource } from "../lib/types";

interface ResourceSelectionProps {
  onSelectResource: (resource: Resource) => void;
  onBack: () => void;
}

export default function ResourceSelection({
  onSelectResource,
  onBack,
}: ResourceSelectionProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <button
            type='button'
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2 text-2xl font-semibold">
            Select a Resource
          </h1>
          <p className="text-gray-600">
            Choose which kitchen resource you&apos;d like to book
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Stove 1 */}
          <button
            type="button"
            onClick={() => onSelectResource("stove-1")}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-indigo-300 transition text-left group"
          >
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-200 transition">
              <Flame className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-gray-900 mb-2 font-medium">Stove 1</h3>
            <p className="text-gray-600 mb-4">
              Single stove burner for quick cooking
            </p>
            <div className="flex items-center gap-2 text-indigo-600">
              <Calendar className="w-4 h-4" />
              <span>1 hour slots</span>
            </div>
          </button>

          {/* Stove 2 */}
          <button
            onClick={() => onSelectResource("stove-2")}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-indigo-300 transition text-left group"
          >
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-200 transition">
              <Flame className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-gray-900 mb-2 font-medium">Stove 2</h3>
            <p className="text-gray-600 mb-4">
              Single stove burner for quick cooking
            </p>
            <div className="flex items-center gap-2 text-indigo-600">
              <Calendar className="w-4 h-4" />
              <span>1 hour slots</span>
            </div>
          </button>
             {/* oven 1 */}
          <button
            onClick={() => onSelectResource("oven-1")}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-indigo-300 transition text-left group"
          >
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-200 transition">
              <Flame className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-gray-900 mb-2 font-medium">oven 1</h3>
            
            <div className="flex items-center gap-2 text-indigo-600">
              <Calendar className="w-4 h-4" />
              <span>1 hour slots</span>
            </div>
          </button>
          {/* Entire Kitchen */}
          <button
            onClick={() => onSelectResource("entire-kitchen")}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-indigo-300 transition text-left group"
          >
            <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-200 transition">
              <ChefHat className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-gray-900 mb-2 font-medium">Entire Kitchen</h3>
            <p className="text-gray-600 mb-4">
              Full kitchen access for larger meals
            </p>
            <div className="flex items-center gap-2 text-indigo-600">
              <Calendar className="w-4 h-4" />
              <span>3 hour slots</span>
            </div>
          </button>
        </div>
      </main>
    </div>
  );
}
