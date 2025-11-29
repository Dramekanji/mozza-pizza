"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const SpecialOffer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 9,
    minutes: 22,
    seconds: 48,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 bg-gradient-to-br from-primary-red to-[#8B1F00] relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-40 h-40 border-4 border-white rounded-full" />
        <div className="absolute bottom-20 left-20 w-32 h-32 border-4 border-primary-yellow rounded-full" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-white z-10 order-2 lg:order-1"
          >
            {/* Decorative Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-accent text-primary-yellow text-2xl md:text-3xl mb-4"
            >
              Offre Spéciale
            </motion.p>

            {/* Main Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight"
            >
              Pizza{" "}
              <span className="text-primary-yellow">Napolitaine</span>
            </motion.h2>

            {/* Save Badge */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={isInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ delay: 0.6, type: "spring", duration: 0.8 }}
              className="inline-block mb-6"
            >
              <div className="bg-primary-yellow text-secondary-black font-bold py-3 px-6 rounded-full text-xl">
                Économisez 60%
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-lg mb-8 text-white/90 max-w-lg"
            >
              Profitez de notre offre exceptionnelle sur notre pizza napolitaine
              authentique. Préparée avec des ingrédients importés d&apos;Italie et
              cuite au four à bois traditionnel.
            </motion.p>

            {/* Countdown Timer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mb-8"
            >
              <div className="grid grid-cols-4 gap-4 max-w-md">
                {[
                  { value: timeLeft.days, label: "JOURS" },
                  { value: timeLeft.hours, label: "HEURES" },
                  { value: timeLeft.minutes, label: "MINUTES" },
                  { value: timeLeft.seconds, label: "SECONDES" },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.9 + index * 0.1, type: "spring" }}
                    className="text-center"
                  >
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-2">
                      <motion.span
                        key={item.value}
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-3xl md:text-4xl font-bold block"
                      >
                        {String(item.value).padStart(2, "0")}
                      </motion.span>
                    </div>
                    <span className="text-xs md:text-sm text-white/70 font-medium">
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>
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

          {/* Right Content - Pizza Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative z-10 order-1 lg:order-2"
          >
            <div className="relative">
              {/* Pizza Image */}
              <motion.div
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]"
              >
                <Image
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80"
                  alt="Pizza Napolitaine"
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              </motion.div>

              {/* Floating Ingredients */}
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -top-10 -right-10 w-20 h-20 md:w-24 md:h-24"
              >
                <Image
                  src="https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=200&q=80"
                  alt="Ingrédient"
                  fill
                  className="object-contain"
                />
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                }}
                className="absolute bottom-0 -left-10 w-16 h-16 md:w-20 md:h-20"
              >
                <Image
                  src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&q=80"
                  alt="Basilic"
                  fill
                  className="object-contain"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;
