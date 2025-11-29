"use client";

import { motion } from "framer-motion";
import { FiPhone } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";
import { useLocation } from "@/lib/LocationContext";

const Hero = () => {
  const { currentLocation } = useLocation();

  return (
    <section
      id="accueil"
      className="relative min-h-screen bg-gradient-to-br from-primary-red to-[#8B1F00] overflow-hidden pt-20"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border-4 border-white rounded-full" />
        <div className="absolute bottom-40 left-1/4 w-24 h-24 border-4 border-white rounded-full" />
        <div className="absolute top-1/3 right-20 w-40 h-40 border-4 border-primary-yellow rounded-full" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-5rem)]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white z-10"
          >
            {/* Decorative Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-accent text-primary-yellow text-2xl md:text-3xl mb-4"
            >
              Meilleur Choix
            </motion.p>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-6 leading-tight"
            >
              PIZZA
              <br />
              <span className="text-primary-yellow">FROMAGE</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-lg md:text-xl mb-8 max-w-lg text-white/90"
            >
              Découvrez nos délicieuses pizzas préparées avec des ingrédients
              frais et de qualité. Un délice inoubliable vous attend!
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Link
                href="/menu"
                className="bg-primary-yellow text-secondary-black font-bold py-4 px-8 rounded-full hover:bg-primary-yellow/90 transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                COMMANDER
              </Link>
              <Link
                href="/menu"
                className="border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-primary-red transition-all duration-300 text-center"
              >
                VOIR MENU
              </Link>
            </motion.div>

            {/* Phone Number */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex items-center space-x-3"
            >
              <div className="bg-primary-yellow/20 p-3 rounded-full">
                <FiPhone className="w-6 h-6 text-primary-yellow" />
              </div>
              <div>
                <p className="text-sm text-white/70">COMMANDER MAINTENANT</p>
                <a
                  href={`tel:${currentLocation.phone.replace(/\D/g, "")}`}
                  className="text-xl font-bold hover:text-primary-yellow transition-colors"
                >
                  {currentLocation.phone}
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Pizza Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative z-10 flex items-center justify-center"
          >
            {/* Decorative Elements Container - Behind Pizza */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Rotating Yellow Lines */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-[500px] h-[500px] md:w-[650px] md:h-[650px] lg:w-[750px] lg:h-[750px]"
              >
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 w-3 md:w-4 lg:w-5 h-32 md:h-52 lg:h-64 bg-primary-yellow/70"
                    style={{
                      transform: `rotate(${i * 45}deg) translateY(-${220 + (i % 2) * 60}px)`,
                      transformOrigin: "0 0",
                    }}
                  />
                ))}
              </motion.div>

              {/* Concentric Arcs - Top Left */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute -top-10 -left-10 md:top-0 md:left-0 w-40 h-40 md:w-52 md:h-52"
              >
                <svg viewBox="0 0 150 150" fill="none" className="w-full h-full">
                  <path
                    d="M 30 75 Q 30 30, 75 30"
                    stroke="#FFAD01"
                    strokeWidth="4"
                    fill="none"
                    opacity="0.5"
                  />
                  <path
                    d="M 40 75 Q 40 40, 75 40"
                    stroke="#FFAD01"
                    strokeWidth="4"
                    fill="none"
                    opacity="0.4"
                  />
                  <path
                    d="M 50 75 Q 50 50, 75 50"
                    stroke="#FFAD01"
                    strokeWidth="3"
                    fill="none"
                    opacity="0.3"
                  />
                </svg>
              </motion.div>

              {/* Flowing Curved Lines - Top Right */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -top-5 -right-5 md:top-5 md:right-10 w-48 h-32 md:w-60 md:h-40"
              >
                <svg viewBox="0 0 180 120" fill="none" className="w-full h-full">
                  <path
                    d="M 10 60 Q 90 20, 170 40"
                    stroke="white"
                    strokeWidth="5"
                    fill="none"
                    opacity="0.7"
                  />
                  <path
                    d="M 20 80 Q 90 50, 160 70"
                    stroke="white"
                    strokeWidth="4"
                    fill="none"
                    opacity="0.5"
                  />
                </svg>
              </motion.div>

              {/* Concentric Circles - Bottom Right */}
              <motion.div
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: 360 }}
                transition={{ delay: 1.2, duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-5 -right-5 md:bottom-5 md:right-10 w-36 h-36 md:w-48 md:h-48"
              >
                <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
                  <circle cx="60" cy="60" r="50" stroke="#FFAD01" strokeWidth="3" opacity="0.2" fill="none" />
                  <circle cx="60" cy="60" r="40" stroke="#FFAD01" strokeWidth="3" opacity="0.25" fill="none" />
                  <circle cx="60" cy="60" r="30" stroke="#FFAD01" strokeWidth="3" opacity="0.3" fill="none" />
                  <circle cx="60" cy="60" r="20" stroke="#FFAD01" strokeWidth="3" opacity="0.35" fill="none" />
                </svg>
              </motion.div>

              {/* Curved Swooshes - Bottom Left */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="absolute -bottom-10 -left-10 md:bottom-0 md:left-5 w-40 h-40 md:w-52 md:h-52"
              >
                <svg viewBox="0 0 150 150" fill="none" className="w-full h-full">
                  <path
                    d="M 20 130 Q 60 90, 30 50"
                    stroke="white"
                    strokeWidth="4"
                    fill="none"
                    opacity="0.6"
                  />
                  <path
                    d="M 40 140 Q 80 110, 50 70"
                    stroke="white"
                    strokeWidth="3"
                    fill="none"
                    opacity="0.4"
                  />
                </svg>
              </motion.div>

              {/* Pulsing Dots - Left Side */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 0.6 }}
                className="absolute left-0 md:left-8 top-1/2 -translate-y-1/2"
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{
                      delay: i * 0.2,
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-3 h-3 md:w-4 md:h-4 bg-primary-yellow rounded-full mb-4 opacity-50"
                  />
                ))}
              </motion.div>
            </div>

            {/* Pizza Image Container - On Top */}
            <div className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] lg:w-[480px] lg:h-[480px] z-30">
              <motion.div
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full h-full"
              >
                <Image
                  src="/images/cheese-pizza.png"
                  alt="Délicieuse Pizza Fromage"
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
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
  );
};

export default Hero;
