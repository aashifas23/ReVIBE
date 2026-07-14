"use client";

import Link from "next/link";

export default function Navbar() {
  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Upload", href: "/upload" },
    { name: "AI Analysis", href: "/analysis" },
    { name: "Community", href: "/community" },
    { name: "Team", href: "/team" },
    { name: "Signup", href: "/signup"},
  ];

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-bold text-green-600"
        >
          🌱 ReVIBE
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-green-600 font-medium transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Get Started Button */}
        <Link
          href="/upload"
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-full font-semibold transition"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}