"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FiCheck } from "react-icons/fi";
import { GiPizzaSlice, GiCookingPot, GiChefToque } from "react-icons/gi";
import { MdDeliveryDining } from "react-icons/md";
import Image from "next/image";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const images = [
    {
      src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
      alt: "Pizza artisanale",
    },
    {
      src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
      alt: "Chef préparant une pizza",
    },
    {
      src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
      alt: "Pizza au four",
    },
    {
      src: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=600&q=80",
      alt: "Clients satisfaits",
    },
  ];

  const features = [
    {
      icon: <GiPizzaSlice className="w-8 h-8" />,
      title: "Nourriture Fraîche",
      description: "Ingrédients frais quotidiennement",
    },
    {
      icon: <MdDeliveryDining className="w-8 h-8" />,
      title: "Livraison Rapide",
      description: "En 30 minutes ou moins",
    },
    {
      icon: <FiCheck className="w-8 h-8" />,
      title: "Qualité Supérieure",
      description: "Produits de première qualité",
    },
    {
      icon: <GiChefToque className="w-8 h-8" />,
      title: "Expert Cuisinier",
      description: "Chefs professionnels expérimentés",
    },
  ];

  return (
    <section
      id="apropos"
      ref={ref}
      className="py-16 md:py-24 bg-accent-cream relative overflow-hidden"
    >
      {/* Decorative Basil Leaf */}
      <div className="absolute top-10 right-10 opacity-10">
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          className="text-primary-red"
        >
          <path
            d="M60 10C40 10 30 30 30 50C30 70 40 90 60 110C80 90 90 70 90 50C90 30 80 10 60 10Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative overflow-hidden rounded-2xl shadow-lg group aspect-square"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Decorative Basil Icon */}
            <motion.div
              initial={{ rotate: -20, opacity: 0 }}
              animate={isInView ? { rotate: 0, opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <svg
                width="60"
                height="60"
                viewBox="0 0 60 60"
                fill="none"
                className="text-primary-red/20"
              >
                <path
                  d="M30 5C20 5 15 15 15 25C15 35 20 45 30 55C40 45 45 35 45 25C45 15 40 5 30 5Z"
                  fill="currentColor"
                />
              </svg>
            </motion.div>

            {/* Section Title */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-accent text-primary-yellow text-2xl md:text-3xl"
            >
              À Propos de Nous
            </motion.p>

            {/* Main Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight"
            >
              Nous Faisons La Meilleure{" "}
              <span className="text-primary-red">Pizza</span> de la Ville
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-gray-600 text-lg leading-relaxed"
            >
              Chez Mozza Pizza, nous sommes passionnés par la création de pizzas
              exceptionnelles. Nos chefs experts utilisent uniquement les
              meilleurs ingrédients frais pour vous offrir une expérience
              culinaire inoubliable. Chaque pizza est préparée avec amour et
              attention aux détails.
            </motion.p>

            {/* Features Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
                  className="flex items-start space-x-4 group"
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-primary-red/10 rounded-full flex items-center justify-center text-primary-red group-hover:bg-primary-red group-hover:text-white transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
