"use client";

import Link from "next/link";
import { useState } from "react";
import { HiOutlineMenu, HiOutlineX, HiOutlineShoppingCart, HiOutlineUser, HiOutlineSearch } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(3);
  const [search, setSearch] = useState("");

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="w-full flex items-center justify-between px-4 md:px-6 py-4">
        
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 font-bold text-2xl">
          <span className="text-blue-600">Nir'Shop</span>
          <span className="bg-blue-600 text-white w-14 h-14 flex items-center justify-center rounded-full text-2xl">
            .com
          </span>
        </Link>

        {/* Barre de recherche Desktop */}
        <div className="hidden md:flex flex-1 mx-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Catégories, produits..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-300 rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>

        {/* Navigation Desktop */}
        <div className="hidden md:flex items-center space-x-4">
          <Link href="/categories" className="hover:text-blue-600">Catégories</Link>
          <Link href="/orders" className="hover:text-blue-600">Commandes</Link>
          <Link href="/delivery" className="hover:text-blue-600">Livraison</Link>
          <Link href="/partners" className="hover:text-blue-600">Partenaires</Link>
          <Link href="/about" className="hover:text-blue-600">À propos</Link>

          {/* Icônes panier et profil */}
          <div className="relative">
            <Link href="/cart" className="text-gray-700 hover:text-blue-600">
              <HiOutlineShoppingCart size={24} />
            </Link>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </div>
          <Link href="/profile" className="text-gray-700 hover:text-blue-600">
            <HiOutlineUser size={24} />
          </Link>
        </div>

        {/* Menu mobile */}
        <div className="md:hidden flex items-center space-x-4">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <HiOutlineX size={24} /> : <HiOutlineMenu size={24} />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-gray-100 overflow-hidden"
          >
            <div className="p-4 space-y-4">
              {/* Barre de recherche mobile */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Produits, catégories..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full border border-gray-300 rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              </div>

              {/* Navigation mobile */}
              <Link href="/categories" className="block hover:text-blue-600">Catégories</Link>
              <Link href="/orders" className="block hover:text-blue-600">Commandes</Link>
              <Link href="/delivery" className="block hover:text-blue-600">Livraison</Link>
              <Link href="/partners" className="block hover:text-blue-600">Partenaires</Link>
              <Link href="/about" className="block hover:text-blue-600">À propos</Link>

              {/* Icônes mobile */}
              <div className="flex space-x-4 mt-2">
                <div className="relative">
                  <Link href="/cart" className="text-gray-700 hover:text-blue-600">
                    <HiOutlineShoppingCart size={24} />
                  </Link>
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                      {cartCount}
                    </span>
                  )}
                </div>
                <Link href="/profile" className="text-gray-700 hover:text-blue-600">
                  <HiOutlineUser size={24} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
