"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MdDeliveryDining } from "react-icons/md";
import { FiClock, FiDollarSign, FiMapPin } from "react-icons/fi";

const Delivery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: <FiClock className="w-8 h-8" />,
      title: "Livraison en 30 minutes",
      description: "Rapide et efficace",
    },
    {
      icon: <FiDollarSign className="w-8 h-8" />,
      title: "Livraison gratuite à partir de 65$",
      description: "Économisez sur vos commandes",
    },
    {
      icon: <FiMapPin className="w-8 h-8" />,
      title: "Livraison à votre porte",
      description: "Service direct et personnalisé",
    },
  ];

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 bg-gradient-to-br from-primary-red to-[#8B1F00] relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-40 h-40 border-4 border-white rounded-full" />
        <div className="absolute bottom-20 right-20 w-32 h-32 border-4 border-primary-yellow rounded-full" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            {/* Large Yellow Circle Background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-primary-yellow rounded-full opacity-90" />
            </div>

            {/* Scooter Illustration */}
            <motion.div
              animate={{
                x: [0, 10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 flex items-center justify-center"
            >
              <div className="relative w-[280px] h-[280px] md:w-[360px] md:h-[360px]">
                <MdDeliveryDining className="w-full h-full text-primary-red drop-shadow-2xl" />
              </div>
            </motion.div>

            {/* Decorative Elements - Floating Icons */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-10 right-10 bg-white rounded-full p-4 shadow-xl"
            >
              <FiClock className="w-8 h-8 text-primary-red" />
            </motion.div>

            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, -10, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute bottom-10 left-10 bg-white rounded-full p-4 shadow-xl"
            >
              <FiMapPin className="w-8 h-8 text-primary-red" />
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-white z-10 order-1 lg:order-2"
          >
            {/* Decorative Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-accent text-primary-yellow text-2xl md:text-3xl mb-4"
            >
              Livraison Rapide
            </motion.p>

            {/* Main Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight"
            >
              Votre Favorite{" "}
              <span className="text-primary-yellow">Pizza</span> En Route
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-lg mb-8 text-white/90 max-w-lg"
            >
              Profitez de notre service de livraison rapide et fiable.
              Votre pizza chaude et délicieuse arrive directement à votre porte,
              prête à être savourée!
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="space-y-6 mb-8"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.9 + index * 0.1, duration: 0.6 }}
                  className="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-primary-yellow rounded-lg flex items-center justify-center text-secondary-black">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                    <p className="text-white/80 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <button className="bg-primary-yellow text-secondary-black font-bold py-4 px-10 rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                COMMANDER MAINTENANT
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Delivery;
