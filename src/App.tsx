import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Globe, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function App() {
  const websiteUrl = "https://tiroalpalo.com/";
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleAccess = () => {
    setIsRedirecting(true);
    setTimeout(() => {
      window.location.href = websiteUrl;
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full"
      >
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
            className="mb-8"
          >
            <div className="w-40 h-40 mx-auto mb-6 relative">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6900a73832b4f9599fd563e7/443afb832_tiroalpalo.png"
                alt="Tiro al Palo"
                className="w-full h-full object-contain drop-shadow-lg"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
              Tiro al Palo
            </h1>
            <p className="text-gray-600 text-lg mb-8">
              Tu portal de fútbol amateur
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            <Button
              onClick={handleAccess}
              disabled={isRedirecting}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              {isRedirecting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Accediendo...
                </>
              ) : (
                <>
                  <Globe className="w-5 h-5 mr-2" />
                  Acceder al Sitio Web
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>

            <div className="pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
                <ExternalLink className="w-4 h-4" />
                Te redirigiremos a la web Oficial
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-center"
        >
          <p className="text-sm text-gray-600">
            © 2025/26 Tiro al Palo - Fútbol Amateur
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}