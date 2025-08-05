"use client";
import Link from "next/link";

export const Navbar = () => {
  return (
    <nav className="w-full flex items-center justify-between px-6 py-3 bg-gray-100 dark:bg-gray-800 shadow">
      <h1 className="text-xl font-bold">My Next App</h1>
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
};
