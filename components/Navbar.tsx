"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPhone, FiUser, FiSearch, FiShoppingCart, FiMenu, FiX, FiMapPin } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";
import { useLocation } from "@/lib/LocationContext";

const Navbar = () => {
  const { currentLocation, setShowLocationModal } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "À Propos", href: "/#apropos" },
    { name: "Menu", href: "/menu" },
    { name: "Contactez-nous", href: "/#contact" },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-secondary-black/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center">
                <div className="relative w-32 h-16 md:w-40 md:h-20">
                  <Image
                    src="/images/mozza-pizza-logo.png"
                    alt="Mozza Pizza"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-white hover:text-primary-yellow transition-colors duration-300 font-medium"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-4 md:space-x-6">
              {/* Location Switcher */}
              <button
                onClick={() => setShowLocationModal(true)}
                className="hidden lg:flex items-center space-x-2 text-white hover:text-primary-yellow transition-colors group"
                aria-label="Changer de restaurant"
              >
                <FiMapPin className="w-5 h-5" />
                <span className="font-medium text-sm">
                  {currentLocation.id === "hull" ? "Hull" : "Gatineau"}
                </span>
              </button>

              {/* Phone - Hidden on mobile */}
              <a
                href={`tel:${currentLocation.phone.replace(/\D/g, "")}`}
                className="hidden md:flex items-center space-x-2 text-white hover:text-primary-yellow transition-colors"
              >
                <FiPhone className="w-5 h-5" />
                <span className="font-medium">{currentLocation.phone}</span>
              </a>

              {/* Icons */}
              <button
                aria-label="Ouvrir une session"
                className="text-white hover:text-primary-yellow transition-colors"
              >
                <FiUser className="w-5 h-5" />
              </button>
              <button
                aria-label="Rechercher"
                className="hidden md:block text-white hover:text-primary-yellow transition-colors"
              >
                <FiSearch className="w-5 h-5" />
              </button>
              <button
                aria-label="Panier"
                className="text-white hover:text-primary-yellow transition-colors relative"
              >
                <FiShoppingCart className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-primary-red text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  0
                </span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-white hover:text-primary-yellow transition-colors"
                aria-label="Menu"
              >
                <motion.div
                  animate={isMobileMenuOpen ? "open" : "closed"}
                  variants={{
                    open: { rotate: 180 },
                    closed: { rotate: 0 },
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {isMobileMenuOpen ? (
                    <FiX className="w-6 h-6" />
                  ) : (
                    <FiMenu className="w-6 h-6" />
                  )}
                </motion.div>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Slide Menu */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-[280px] bg-secondary-black z-50 lg:hidden shadow-2xl"
            >
              <div className="p-8">
                {/* Close Button */}
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="absolute top-6 right-6 text-white hover:text-primary-yellow transition-colors"
                  aria-label="Fermer le menu"
                >
                  <FiX className="w-6 h-6" />
                </button>

                {/* Logo */}
                <div className="mb-8 mt-4 flex justify-center">
                  <div className="relative w-32 h-20">
                    <Image
                      src="/images/mozza-pizza-logo.png"
                      alt="Mozza Pizza"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Navigation Links */}
                <nav className="space-y-6">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      onClick={handleLinkClick}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="block text-white hover:text-primary-yellow transition-colors duration-300 font-medium text-lg py-2 border-b border-white/10"
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </nav>

                {/* Location Switcher */}
                <motion.button
                  onClick={() => {
                    setShowLocationModal(true);
                    setIsMobileMenuOpen(false);
                  }}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center justify-between w-full text-white hover:text-primary-yellow transition-colors mt-8 p-4 bg-primary-yellow/10 rounded-lg border border-primary-yellow/30"
                >
                  <div className="flex items-center space-x-2">
                    <FiMapPin className="w-5 h-5 text-primary-yellow" />
                    <div className="text-left">
                      <p className="text-xs text-white/70">Restaurant</p>
                      <p className="font-medium">{currentLocation.id === "hull" ? "Hull" : "Gatineau"}</p>
                    </div>
                  </div>
                  <span className="text-xs text-primary-yellow">Changer</span>
                </motion.button>

                {/* Phone Number */}
                <motion.a
                  href={`tel:${currentLocation.phone.replace(/\D/g, "")}`}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center space-x-2 text-white hover:text-primary-yellow transition-colors mt-4 p-4 bg-primary-red/20 rounded-lg"
                >
                  <FiPhone className="w-5 h-5" />
                  <span className="font-medium">{currentLocation.phone}</span>
                </motion.a>

                {/* CTA Button */}
                <motion.a
                  href="#menu"
                  onClick={handleLinkClick}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="block mt-6 bg-primary-yellow text-secondary-black font-bold py-3 px-6 rounded-full text-center hover:bg-primary-yellow/90 transition-all duration-300"
                >
                  Commander Maintenant
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
