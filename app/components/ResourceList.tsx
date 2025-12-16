"use client";

import { Flame, ChefHat, Microwave, Calendar } from "lucide-react";
import type { Resource } from "../lib/types";

interface ResourceListProps {
  onSelectResource: (resource: Resource) => void;
  selectedResource: Resource | null;
}

export default function ResourceList({ onSelectResource, selectedResource }: ResourceListProps) {
  const resources: { id: Resource; name: string; description: string; slots: string; icon: JSX.Element }[] = [
    {
      id: "stove-1",
      name: "Stove 1",
      description: "Single stove burner for quick cooking",
      slots: "1 hour slots",
      icon: <Flame className="w-8 h-8 text-orange-600" />,
    },
    {
      id: "stove-2",
      name: "Stove 2",
      description: "Single stove burner for quick cooking",
      slots: "1 hour slots",
      icon: <Flame className="w-8 h-8 text-orange-600" />,
    },
    {
      id: "oven-1",
      name: "Oven 1",
      description: "A single oven for baking",
      slots: "1 hour slots",
      icon: <Flame className="w-8 h-8 text-orange-600" />,
    },
    {
      id: "oven-2",
      name: "Oven 2",
      description: "A second oven for baking",
      slots: "1 hour slots",
      icon: <Flame className="w-8 h-8 text-orange-600" />,
    },
    {
      id: "microwave",
      name: "Microwave",
      description: "For quick heating",
      slots: "30 min slots",
      icon: <Microwave className="w-8 h-8 text-gray-600" />,
    },
    {
      id: "entire-kitchen",
      name: "Entire Kitchen",
      description: "Full kitchen access for larger meals",
      slots: "3 hour slots",
      icon: <ChefHat className="w-8 h-8 text-indigo-600" />,
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="mb-4">
        <h2 className="text-3xl font-semibold text-gray-900">Select a Resource</h2>
      </div>
      <div className="space-y-4">
        {resources.map((resource) => (
          <button
            key={resource.id}
            type="button"
            onClick={() => onSelectResource(resource.id)}
            className={`w-full text-left p-4 border rounded-lg transition ${
              selectedResource === resource.id
                ? "border-indigo-500 bg-indigo-50"
                : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${selectedResource === resource.id ? 'bg-indigo-100' : 'bg-gray-100'}`}>
                {resource.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 font-medium">{resource.name}</h3>
                <p className="text-gray-600 text-sm">{resource.description}</p>
                <div className="flex items-center gap-2 text-indigo-600 text-sm mt-1">
                  <Calendar className="w-4 h-4" />
                  <span>{resource.slots}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
