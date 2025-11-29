"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Image from "next/image";

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      text: "C'est un excellent restaurant avec une cuisine gastronomique où seuls les meilleurs professionnels travaillent. Les pizzas sont délicieuses et le service est impeccable!",
      name: "Marie Dubois",
      role: "Cliente Régulière",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    },
    {
      text: "La meilleure pizza de Gatineau sans aucun doute! Les ingrédients sont frais, la pâte est parfaite et la livraison est toujours rapide. Je recommande vivement!",
      name: "Jean Tremblay",
      role: "Client Satisfait",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    },
    {
      text: "Une expérience culinaire exceptionnelle! L'ambiance est chaleureuse et les pizzas sont tout simplement incroyables. C'est devenu notre restaurant préféré.",
      name: "Sophie Martin",
      role: "Amatrice de Pizza",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 bg-accent-cream relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 opacity-5">
        <svg width="150" height="150" viewBox="0 0 150 150">
          <text
            x="50%"
            y="50%"
            dominantBaseline="middle"
            textAnchor="middle"
            fontSize="120"
            fill="currentColor"
            className="text-primary-red"
          >
            &quot;
          </text>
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
            Nos Témoignages
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-secondary-black"
          >
            Pourquoi Les <span className="text-primary-red">Clients</span> Nous
            Choisissent?
          </motion.h2>
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Testimonial Cards */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <AnimatePresence mode="popLayout">
                {[0, 1].map((offset) => {
                  const index = (currentIndex + offset) % testimonials.length;
                  const testimonial = testimonials[index];

                  return (
                    <motion.div
                      key={`${currentIndex}-${offset}`}
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ duration: 0.5 }}
                      className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                    >
                      {/* Quote Icon */}
                      <div className="text-primary-red/20 mb-4">
                        <svg
                          width="40"
                          height="40"
                          viewBox="0 0 40 40"
                          fill="currentColor"
                        >
                          <path d="M10 16c-3.3 0-6 2.7-6 6v8c0 3.3 2.7 6 6 6h4V26h-4v-4h4v-6h-4zm16 0c-3.3 0-6 2.7-6 6v8c0 3.3 2.7 6 6 6h4V26h-4v-4h4v-6h-4z" />
                        </svg>
                      </div>

                      {/* Testimonial Text */}
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        &quot;{testimonial.text}&quot;
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center space-x-4">
                        <div className="relative w-14 h-14 rounded-full overflow-hidden">
                          <Image
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-bold text-primary-red text-lg">
                            {testimonial.name}
                          </h4>
                          <p className="text-gray-600 text-sm">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center space-x-4">
              {/* Previous Button */}
              <button
                onClick={goToPrevious}
                className="bg-white hover:bg-primary-red text-primary-red hover:text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-110"
                aria-label="Témoignage précédent"
              >
                <FiChevronLeft className="w-6 h-6" />
              </button>

              {/* Pagination Dots */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "bg-primary-yellow w-8"
                        : "bg-gray-300 hover:bg-primary-red"
                    }`}
                    aria-label={`Aller au témoignage ${index + 1}`}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={goToNext}
                className="bg-white hover:bg-primary-red text-primary-red hover:text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-110"
                aria-label="Témoignage suivant"
              >
                <FiChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
