'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL =
    'https://wa.me/573224649800?text=Hola,%20quiero%20información%20sobre%20el%20programa%20de%20bachillerato%20virtual';

export default function WhatsAppButton() {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
            {/* Tooltip */}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, x: 10, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 10, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-lg"
                    >
                        ¿Tienes preguntas? ¡Escríbenos!
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Button */}
            <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-whatsapp/30 transition-colors duration-200 hover:bg-whatsapp-dark sm:h-16 sm:w-16"
                aria-label="Contactar por WhatsApp"
            >
                <MessageCircle size={28} fill="white" />
            </motion.a>

            {/* Pulse animation ring */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-end">
                <div className="h-14 w-14 animate-ping rounded-full bg-whatsapp/20 sm:h-16 sm:w-16" />
            </div>
        </div>
    );
}
