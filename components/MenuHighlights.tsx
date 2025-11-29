"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import menuData from "@/menu-data.json";

const MenuHighlights = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Get pizzas from menu data
  const pizzasCategory = menuData.categories.find((cat: any) => cat.name === "Pizzas");
  const allPizzas = pizzasCategory?.items || [];

  // Select 8 popular pizzas with images - using actual Mozza Pizza menu items
  const menuItems = [
    {
      name: "Pepperoni Mozzarella",
      description: allPizzas.find((p: any) => p.name === "Pepperoni Mozzarella")?.description || "Sauce, mozzarella, pepperoni",
      price: allPizzas.find((p: any) => p.name === "Pepperoni Mozzarella")?.sizes?.[1]?.price || 21.45,
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80",
    },
    {
      name: "Végétarienne",
      description: allPizzas.find((p: any) => p.name === "Végétarienne")?.description || "Champignons, poivrons verts, olives, tomates et oignons",
      price: allPizzas.find((p: any) => p.name === "Végétarienne")?.sizes?.[1]?.price || 23.95,
      image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=400&q=80",
    },
    {
      name: "Hawaïenne",
      description: allPizzas.find((p: any) => p.name === "Hawaïenne")?.description || "Jambon et ananas",
      price: allPizzas.find((p: any) => p.name === "Hawaïenne")?.sizes?.[1]?.price || 23.95,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    },
    {
      name: "4 Fromages",
      description: allPizzas.find((p: any) => p.name === "4 Fromages")?.description || "Mozzarella, parmesan, provolone et cheddar",
      price: allPizzas.find((p: any) => p.name === "4 Fromages")?.sizes?.[1]?.price || 23.95,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
    },
    {
      name: "Poulet BBQ",
      description: allPizzas.find((p: any) => p.name === "Poulet BBQ")?.description || "Fromage, poitrine de poulet cajun et sauce BBQ",
      price: allPizzas.find((p: any) => p.name === "Poulet BBQ")?.sizes?.[1]?.price || 21.45,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80",
    },
    {
      name: "Toute Garnie",
      description: allPizzas.find((p: any) => p.name === "Toute Garnie")?.description || "Pepperoni, champignons et poivrons verts",
      price: allPizzas.find((p: any) => p.name === "Toute Garnie")?.sizes?.[1]?.price || 23.95,
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80",
    },
    {
      name: "La Délicieuse",
      description: allPizzas.find((p: any) => p.name === "La Délicieuse")?.description || "Pepperoni, bacon, oignons",
      price: allPizzas.find((p: any) => p.name === "La Délicieuse")?.sizes?.[1]?.price || 23.95,
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
    },
    {
      name: "Amateurs de Viandes",
      description: allPizzas.find((p: any) => p.name === "Amateurs de Viandes")?.description || "Pepperoni, bacon, jambon et saucisse Italienne",
      price: allPizzas.find((p: any) => p.name === "Amateurs de Viandes")?.sizes?.[1]?.price || 26.45,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80",
    },
  ];

  return (
    <section id="menu" ref={ref} className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 opacity-5">
        <svg width="100" height="100" viewBox="0 0 100 100">
          <path
            d="M50 10L61.8 38.2L90 38.2L67.1 55.9L78.9 84.1L50 66.4L21.1 84.1L32.9 55.9L10 38.2L38.2 38.2L50 10Z"
            fill="currentColor"
            className="text-primary-red"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-accent text-primary-yellow text-2xl md:text-3xl mb-3"
          >
            Notre Menu Délicieux
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-secondary-black"
          >
            Plats Les Plus Populaires
          </motion.h2>
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-heading font-bold text-xl mb-2 text-secondary-black">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Price and Button */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary-red">
                      {item.price}$
                    </span>
                    <button className="bg-primary-yellow hover:bg-primary-red text-secondary-black hover:text-white font-bold py-2 px-5 rounded-full transition-all duration-300 text-sm">
                      Commander
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* See Menu Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <Link href="/menu">
            <button className="bg-primary-yellow hover:bg-primary-red text-secondary-black hover:text-white font-bold py-4 px-12 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              VOIR MENU COMPLET
            </button>
          </Link>
        </motion.div>

        {/* Decorative Leaf Illustrations */}
        <div className="absolute bottom-10 right-10 opacity-10">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <path
              d="M40 10C30 10 25 20 25 30C25 40 30 50 40 60C50 50 55 40 55 30C55 20 50 10 40 10Z"
              fill="currentColor"
              className="text-primary-red"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;
