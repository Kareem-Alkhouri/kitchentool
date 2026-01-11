"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setCurrentUser } from "../lib/storage";
import { ChefHat } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [id, setId] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !id.trim()) {
      alert("Please provide name and id");
      return;
    }
    setCurrentUser({ id: id.trim(), name: name.trim() });
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-4 mb-4">
          <ChefHat className="w-12 h-12 text-indigo-600" />
          <h1 className="text-4xl font-bold text-gray-900">KitchenPeace</h1>
        </div>
        <p className="text-lg text-gray-600">Sign in to book and manage kitchen resources.</p>
      </div>
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <form onSubmit={submit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-3"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ID or Phone</label>
            <input
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-3"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
