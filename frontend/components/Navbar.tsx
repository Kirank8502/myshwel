"use client";
import { Search, Heart, ShoppingBag, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 text-white bg-transparent">
      {/* Logo */}
      <div className="text-3xl font-bold tracking-tighter flex items-center gap-1">
        <span className="text-yellow-500">S</span>hofy<span className="text-blue-400">.</span>
      </div>

      {/* Center Links */}
      <ul className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest">
        <li className="cursor-pointer hover:text-yellow-500 transition">Home</li>
        <li className="cursor-pointer hover:text-yellow-500 transition">Products</li>
        <li className="cursor-pointer hover:text-yellow-500 transition">Shop</li>
        <li className="cursor-pointer hover:text-yellow-500 transition">Coupons</li>
        <li className="cursor-pointer hover:text-yellow-500 transition">Blog</li>
      </ul>

      {/* Icons */}
      <div className="flex gap-5 items-center">
        <Search size={20} className="cursor-pointer" />
        <div className="relative cursor-pointer">
          <Heart size={20} />
          <span className="absolute -top-2 -right-2 bg-yellow-600 text-[10px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
        </div>
        <div className="relative cursor-pointer">
          <ShoppingBag size={20} />
          <span className="absolute -top-2 -right-2 bg-yellow-600 text-[10px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
        </div>
        <Menu size={20} className="md:hidden cursor-pointer" />
      </div>
    </nav>
  );
}