"use client";

import { UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
      <div className="text-lg font-semibold text-gray-900">PDP Asset Generator</div>
      <div className="flex items-center text-gray-500">
        <UserCircle className="h-6 w-6" aria-hidden="true" />
        <span className="sr-only">User menu</span>
      </div>
    </header>
  );
}
