"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { FaShoppingCart } from "react-icons/fa";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  categoryId: number;
}

interface Category {
  id: number;
  name: string;
  icon: string;
}

// Mock categories
const categories: Category[] = [
  { id: 1, name: "Électronique", icon: "https://picsum.photos/seed/cat1/80/80" },
  { id: 2, name: "Mode", icon: "https://picsum.photos/seed/cat2/80/80" },
  { id: 3, name: "Maison", icon: "https://picsum.photos/seed/cat3/80/80" },
  { id: 4, name: "Beauté", icon: "https://picsum.photos/seed/cat4/80/80" },
  { id: 5, name: "Sport", icon: "https://picsum.photos/seed/cat5/80/80" },
  { id: 6, name: "Livres", icon: "https://picsum.photos/seed/cat6/80/80" },
];

// Mock produits
const products: Product[] = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  name: `Produit ${i + 1}`,
  price: Math.floor(Math.random() * 500000) + 5000,
  image: `https://picsum.photos/seed/product${i + 1}/300/200`,
  categoryId: (i % categories.length) + 1,
}));

// Hero images pour slider
const heroImages = [
  "https://picsum.photos/seed/hero1/1200/400",
  "https://picsum.photos/seed/hero2/1200/400",
  "https://picsum.photos/seed/hero3/1200/400",
];

export default function Home() {
  const [cartCount, setCartCount] = useState(3);
  const [currentHero, setCurrentHero] = useState(0);

  const addToCart = (productId: number) => setCartCount(cartCount + 1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = (ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) ref.current.scrollBy({ left: -300, behavior: "smooth" });
  };
  const scrollRight = (ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) ref.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <main className="bg-gray-100 relative min-h-screen">

      {/* Hero / Slider */}
      <section
        className="relative h-96 w-full flex items-center justify-center text-white text-center"
        style={{
          backgroundImage: `url(${heroImages[currentHero]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-grey bg-opacity-50 backdrop-blur-sm p-6 rounded-lg">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Bienvenue sur Nir'Shop.com</h1>
          <p className="text-lg md:text-xl mb-6">Tout ce dont vous avez besoin, au même endroit !</p>
          <Link href="/shop" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition mr-3">
            Commencer à acheter
          </Link>
          <Link href="/about" className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-gray-200 transition">
            En savoir plus
          </Link>
        </div>
      </section>

      {/* Toutes les catégories en ligne */}
      <section className="max-w-7xl mx-auto px-4 py-6 overflow-x-auto">
        <div className="flex space-x-4 md:space-x-6 lg:space-x-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.id}`}
              className="flex flex-col items-center text-center flex-shrink-0"
            >
              <img src={cat.icon} alt={cat.name} className="w-16 h-16 md:w-20 md:h-20 rounded-full mb-2 object-cover" />
              <span className="text-sm md:text-base font-medium">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Catégories et produits avec carousel */}
      {categories.map((cat) => {
        const catProducts = products.filter((p) => p.categoryId === cat.id);
        return (
          <section key={cat.id} className="max-w-7xl mx-auto px-4 py-8 relative">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">{cat.name}</h2>
              <Link href={`/categories/${cat.id}`} className="text-blue-600 hover:underline">
                Voir plus
              </Link>
            </div>

            {/* Carousel */}
            <div className="relative">
              <button
                onClick={() => scrollLeft(scrollRef)}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition"
              >
                <HiOutlineChevronLeft size={20} />
              </button>

              <div ref={scrollRef} className="flex space-x-4 overflow-x-auto scroll-smooth scrollbar-hide py-2">
                {catProducts.map((prod) => (
                  <div key={prod.id} className="bg-white rounded-lg shadow hover:shadow-lg transition flex-shrink-0 w-56 flex flex-col">
                    <img src={prod.image} alt={prod.name} className="w-full h-32 object-cover" />
                    <div className="p-3 flex-1 flex flex-col justify-between">
                      <h3 className="text-sm font-medium mb-2">{prod.name}</h3>
                      <p className="text-blue-600 font-bold mb-2">{prod.price.toLocaleString("fr-MG")} MGA</p>
                      <div className="flex justify-between mt-auto">
                        <button
                          onClick={() => addToCart(prod.id)}
                          className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition flex items-center justify-center"
                        >
                          <HiOutlineShoppingCart size={18} />
                        </button>
                        <Link
                          href={`/products/${prod.id}`}
                          className="flex-1 ml-2 text-center border border-gray-300 px-3 py-2 rounded-lg hover:bg-gray-100 transition text-sm"
                        >
                          Voir détails
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => scrollRight(scrollRef)}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition"
              >
                <HiOutlineChevronRight size={20} />
              </button>
            </div>
          </section>
        );
      })}

      {/* Bannière devenir Livreur / Fournisseur */}
      <section className="bg-blue-600 py-10 text-center mx-4 my-8 rounded-lg">
        <h2 className="text-2xl font-bold text-white mb-4">Voulez-vous travailler avec nous ?</h2>
        <p className="mb-6 text-white">Rejoignez notre marketplace et commencez à vendre ou livrer vos produits dès aujourd'hui !</p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <Link href="/register-delivery" className="bg-white text-blue-300 font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition">
            Devenir Livreur
          </Link>
          <Link href="/register-seller" className="bg-white text-blue-500 font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition">
            Devenir Fournisseur
          </Link>
        </div>
      </section>

      {/* Icône panier flottante */}
      <Link
        href="/cart"
        className="fixed bottom-5 right-5 bg-blue-600 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition z-50"
      >
        <FaShoppingCart size={22} />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        )}
      </Link>
    </main>
  );
}
