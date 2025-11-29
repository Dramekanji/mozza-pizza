"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FiMail } from "react-icons/fi";

const Newsletter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log("Email submitted:", email);
    setEmail("");
    alert("Merci de vous être abonné! Vérifiez votre email pour votre code de réduction.");
  };

  return (
    <section
      ref={ref}
      className="py-16 md:py-20 bg-gradient-to-r from-primary-red via-[#D63B00] to-primary-yellow relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-20 w-32 h-32 bg-white rounded-full" />
        <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Email Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ type: "spring", duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            <div className="relative">
              {/* Envelope */}
              <div className="bg-white rounded-2xl p-6 shadow-2xl">
                <FiMail className="w-16 h-16 text-primary-red" />
              </div>
              {/* Notification Badge */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-2 -right-2 bg-primary-yellow text-secondary-black font-bold text-xs px-2 py-1 rounded-full"
              >
                10%
              </motion.div>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4"
          >
            Obtenez{" "}
            <span className="text-secondary-black">10% de Réduction</span> sur
            Votre Commande!
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-white/90 text-lg mb-8"
          >
            Abonnez-vous à notre infolettre et recevez des offres exclusives
            directement dans votre boîte de réception
          </motion.p>

          {/* Newsletter Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto"
          >
            <div className="flex-1 relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Entrez Votre Email"
                required
                className="w-full px-6 py-4 rounded-full text-secondary-black placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/50 transition-all duration-300 text-lg"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-secondary-black text-white font-bold px-8 py-4 rounded-full hover:bg-secondary-black/90 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              S&apos;ABONNER
            </motion.button>
          </motion.form>

          {/* Privacy Note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-white/70 text-sm mt-4"
          >
            Nous respectons votre vie privée. Désabonnez-vous à tout moment.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
