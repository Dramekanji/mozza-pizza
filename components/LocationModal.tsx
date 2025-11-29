"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FiMapPin, FiPhone, FiX } from "react-icons/fi";
import { useLocation, locations, Location } from "@/lib/LocationContext";

const LocationModal = () => {
  const {
    currentLocation,
    setCurrentLocation,
    showLocationModal,
    setShowLocationModal,
    detectingLocation,
    wasAutoDetected,
    autoDetectedLocationId
  } = useLocation();

  // Debug logging
  console.log("LocationModal - wasAutoDetected:", wasAutoDetected);
  console.log("LocationModal - currentLocation:", currentLocation.id);
  console.log("LocationModal - autoDetectedLocationId:", autoDetectedLocationId);

  if (!showLocationModal) return null;

  const handleSelectLocation = (location: Location) => {
    setCurrentLocation(location);
    setShowLocationModal(false);
  };

  return (
    <AnimatePresence>
      {showLocationModal && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50"
            onClick={() => !detectingLocation && setShowLocationModal(false)}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-cream-light rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="relative bg-primary-red text-white p-6 rounded-t-2xl">
                <button
                  onClick={() => setShowLocationModal(false)}
                  className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
                  aria-label="Fermer"
                >
                  <FiX className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-3 mb-2">
                  <FiMapPin className="w-8 h-8 text-primary-yellow" />
                  <h2 className="text-2xl md:text-3xl font-heading font-bold">
                    Choisissez votre restaurant
                  </h2>
                </div>
                <p className="text-white/90 text-sm md:text-base">
                  {detectingLocation
                    ? "Détection de votre position en cours..."
                    : "Nous avons sélectionné le restaurant le plus proche de vous"}
                </p>
              </div>

              {/* Content */}
              <div className="p-6">
                {detectingLocation ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <div className="relative w-20 h-20 mb-4">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 border-4 border-primary-yellow border-t-transparent rounded-full"
                      />
                    </div>
                    <p className="text-secondary-black/70 text-center">
                      Recherche du restaurant le plus proche...
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {locations.map((location) => {
                      const isSelected = location.id === currentLocation.id;

                      return (
                        <motion.button
                          key={location.id}
                          onClick={() => setCurrentLocation(location)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`w-full p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                            isSelected
                              ? "border-primary-yellow bg-white shadow-lg"
                              : "border-secondary-black/20 bg-white hover:border-primary-yellow/50 hover:shadow-md"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              {/* Location Name */}
                              <div className="flex items-center gap-2 mb-3">
                                <h3 className="text-xl font-heading font-bold text-secondary-black">
                                  {location.name}
                                </h3>
                                {wasAutoDetected && location.id === autoDetectedLocationId && (
                                  <span className="bg-primary-yellow text-secondary-black text-xs font-bold px-3 py-1 rounded-full">
                                    Le plus proche
                                  </span>
                                )}
                              </div>

                              {/* Address */}
                              <div className="flex items-start gap-2 mb-3">
                                <FiMapPin className="w-5 h-5 text-primary-red flex-shrink-0 mt-0.5" />
                                <p className="text-secondary-black/70">
                                  {location.address}
                                </p>
                              </div>

                              {/* Phone */}
                              <div className="flex items-center gap-2">
                                <FiPhone className="w-5 h-5 text-primary-red flex-shrink-0" />
                                <a
                                  href={`tel:${location.phone.replace(/\D/g, "")}`}
                                  className="text-primary-red font-bold hover:text-primary-red/80 transition-colors"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  {location.phone}
                                </a>
                              </div>
                            </div>

                            {/* Selection Indicator */}
                            <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              isSelected
                                ? "border-primary-yellow bg-primary-yellow"
                                : "border-secondary-black/30"
                            }`}>
                              {isSelected && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="w-3 h-3 bg-white rounded-full"
                                />
                              )}
                            </div>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                )}

                {/* Confirm Button */}
                {!detectingLocation && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    onClick={() => setShowLocationModal(false)}
                    className="w-full mt-6 bg-primary-red text-white font-bold py-4 px-6 rounded-full hover:bg-primary-red/90 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Confirmer ma sélection
                  </motion.button>
                )}

                {/* Manual Selection Note */}
                {!detectingLocation && (
                  <p className="text-center text-sm text-secondary-black/50 mt-4">
                    Vous pouvez changer de restaurant à tout moment
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default LocationModal;
