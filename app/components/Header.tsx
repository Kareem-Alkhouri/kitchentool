import Link from "next/link";
import { ChefHat } from "lucide-react";

interface HeaderProps {
  children?: React.ReactNode;
}

export default function Header({ children }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <ChefHat className="w-8 h-8 text-black" />
          <h1 className="text-2xl font-bold text-gray-900">KitchenPeace</h1>
        </div>
        <div>{children}</div>
      </div>
    </header>
  );
}
