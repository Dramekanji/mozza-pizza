"use client";

import { motion } from "framer-motion";
import { FiFacebook, FiInstagram, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useLocation } from "@/lib/LocationContext";

const Footer = () => {
  const { currentLocation } = useLocation();
  const currentYear = new Date().getFullYear();
  const [currentDay, setCurrentDay] = useState(0);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const now = new Date();
    const day = now.getDay();
    const hours = now.getHours();

    setCurrentDay(day);

    // Check if open (11:00 - 14:00)
    setIsOpen(hours >= 11 && hours < 14);
  }, []);

  const daysOfWeek = [
    "dimanche",
    "lundi",
    "mardi",
    "mercredi",
    "jeudi",
    "vendredi",
    "samedi"
  ];

  // Reorder days to put current day first
  const orderedDays = [
    ...daysOfWeek.slice(currentDay),
    ...daysOfWeek.slice(0, currentDay)
  ];

  return (
    <footer id="contact" className="bg-secondary-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Top Section - Call to Action */}
        <div className="text-center mb-12 pb-12 border-b border-white/10">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
            Un Moment Livré au Bon Moment et au Bon Endroit
          </h2>
          <div className="mb-6">
            <p className="text-xl text-white/80 mb-2">COMMANDER MAINTENANT</p>
            <a
              href={`tel:${currentLocation.phone.replace(/\D/g, "")}`}
              className="text-4xl md:text-5xl font-bold text-primary-yellow hover:text-primary-yellow/80 transition-colors"
            >
              {currentLocation.phone}
            </a>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1 - Brand */}
          <div>
            <div className="mb-4">
              <div className="relative w-40 h-24">
                <Image
                  src="/images/mozza-pizza-logo.png"
                  alt="Mozza Pizza"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              Découvrez l&apos;excellence de la pizza artisanale. Des ingrédients
              frais, une passion pour la qualité et un service exceptionnel
              depuis des années.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/MozzaPizzaHull/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-primary-red rounded-full flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <FiFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/mozza_pizza_hull?igsh=MXVtaGFnZWlkbHl3bg=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-primary-red rounded-full flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <FiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@mozzapizzahull?_r=1&_t=ZP-91nmLC0LaQg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-primary-red rounded-full flex items-center justify-center transition-all duration-300"
                aria-label="TikTok"
              >
                <FaTiktok className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-6 text-primary-yellow">
              Liens Rapides
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Contactez-nous", href: "#contact" },
                { name: "Livraison", href: "#menu" },
                { name: "FAQ", href: "#" },
                { name: "Blog", href: "#" },
                { name: "À Propos", href: "#apropos" },
                { name: "Carrières", href: "#" },
                { name: "Réservation", href: "#" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-primary-yellow transition-colors duration-300 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Open Hours */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4 text-primary-yellow">
              Horaires
            </h3>
            {!isOpen && (
              <p className="text-primary-red font-bold mb-4">
                Fermé ⋅ Ouvre à 11 h 00
              </p>
            )}
            <ul className="space-y-2">
              {orderedDays.map((day, index) => (
                <li
                  key={day}
                  className={`flex justify-between items-center pb-2 ${
                    index < orderedDays.length - 1 ? 'border-b border-white/10' : ''
                  }`}
                >
                  <span className={`capitalize ${index === 0 ? 'text-white font-bold' : 'text-white/70'}`}>
                    {day}
                  </span>
                  <span className={`font-bold ${index === 0 ? 'text-primary-yellow' : 'text-white/70'}`}>
                    11h00–14h00
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact Us */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-6 text-primary-yellow">
              Contactez-Nous
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:hello@mozzapizza.co"
                  className="flex items-start space-x-3 text-white/70 hover:text-primary-yellow transition-colors duration-300"
                >
                  <FiMail className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span>hello@mozzapizza.co</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${currentLocation.phone.replace(/\D/g, "")}`}
                  className="flex items-start space-x-3 text-white/70 hover:text-primary-yellow transition-colors duration-300"
                >
                  <FiPhone className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span>{currentLocation.phone}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start space-x-3 text-white/70">
                  <FiMapPin className="w-5 h-5 mt-1 flex-shrink-0 text-primary-yellow" />
                  <div>
                    <p className="font-bold text-white mb-1">{currentLocation.name}</p>
                    <p className="text-sm">
                      {currentLocation.address}
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/60 text-sm">
              © {currentYear} <span className="font-bold">Mozza Pizza</span>. Tous
              droits réservés
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a
                href="#"
                className="text-white/60 hover:text-primary-yellow transition-colors"
              >
                Conditions Générales
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-primary-yellow transition-colors"
              >
                Politique de Confidentialité
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-primary-yellow transition-colors"
              >
                Plan du Site
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-primary-yellow transition-colors"
              >
                FAQs
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
