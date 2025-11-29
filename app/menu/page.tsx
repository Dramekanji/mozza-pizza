"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import menuData from "@/menu-data.json";

interface MenuItem {
  name: string;
  description: string;
  price?: number;
  sizes?: { size: string; price: number }[];
}

interface MenuCategory {
  name: string;
  items: MenuItem[];
}

const MenuPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const categories = menuData.categories as MenuCategory[];

  const categoryIcons: { [key: string]: string } = {
    "Spécial Petites": "🍕",
    "Spécial Moyennes": "🍕",
    "Spécial Grandes": "🍕",
    "Spécial X-Grandes": "🍕",
    "Pizzas": "🍕",
    "Entrées": "🍟",
    "Salades": "🥗",
    "Wraps": "🌯",
    "Pâtes Savoureuses": "🍝",
    "Ailes de Poulet": "🍗",
    "Doigts De Poulet": "🍗",
    "Sandwichs Roulés Chauds": "🥙",
    "Sous-Marin Chaud": "🥖",
    "Desserts": "🍰",
    "Boissons": "🥤",
  };

  const filteredCategories =
    selectedCategory === "all"
      ? categories
      : categories.filter((cat) => cat.name === selectedCategory);

  return (
    <div className="min-h-screen bg-accent-cream">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-primary-red to-[#8B1F00] overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border-4 border-white rounded-full" />
          <div className="absolute bottom-20 right-20 w-40 h-40 border-4 border-primary-yellow rounded-full" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <p className="font-accent text-primary-yellow text-2xl md:text-3xl mb-4">
              Notre Menu Délicieux
            </p>
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6">
              Explorez Notre Menu Complet
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              Découvrez notre vaste sélection de pizzas, entrées, salades et plus encore.
              Tous préparés avec les meilleurs ingrédients frais.
            </p>
          </motion.div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 80C1200 80 1320 70 1380 65L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="#F5F1E8"
            />
          </svg>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white sticky top-20 z-30 shadow-md">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all duration-300 ${
                selectedCategory === "all"
                  ? "bg-primary-red text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Tout Voir
            </button>
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all duration-300 flex items-center gap-2 ${
                  selectedCategory === category.name
                    ? "bg-primary-red text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <span>{categoryIcons[category.name]}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          {filteredCategories.map((category, catIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className="mb-16"
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-5xl">{categoryIcons[category.name]}</span>
                <div>
                  <h2 className="font-heading font-bold text-3xl md:text-4xl text-secondary-black">
                    {category.name}
                  </h2>
                  <div className="w-20 h-1 bg-primary-yellow mt-2"></div>
                </div>
              </div>

              {/* Items Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: itemIndex * 0.05 }}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <h3 className="font-heading font-bold text-xl mb-2 text-secondary-black">
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className="text-gray-600 text-sm mb-4">
                        {item.description}
                      </p>
                    )}

                    {/* Pricing */}
                    {item.price !== undefined ? (
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold text-primary-red">
                          {item.price.toFixed(2)}$
                        </span>
                        <button className="bg-primary-yellow hover:bg-primary-red text-secondary-black hover:text-white font-bold py-2 px-6 rounded-full transition-all duration-300 text-sm">
                          Commander
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {item.sizes?.map((size) => (
                          <div
                            key={size.size}
                            className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                          >
                            <span className="font-medium text-gray-700">
                              {size.size}
                            </span>
                            <span className="text-xl font-bold text-primary-red">
                              {size.price.toFixed(2)}$
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary-red to-primary-yellow">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">
              Prêt à Commander?
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Appelez-nous maintenant ou visitez-nous pour profiter de nos délicieux plats!
            </p>
            <a
              href="tel:8196436433"
              className="inline-block bg-secondary-black text-white font-bold py-4 px-10 rounded-full hover:bg-secondary-black/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              (819) 643-6433
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MenuPage;
