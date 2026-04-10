import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Calendar } from 'lucide-react';

interface EnvelopeRevealProps {
  onOpen: () => void;
}

export function EnvelopeReveal({ onOpen }: EnvelopeRevealProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  const handleClick = () => {
    if (!isOpened) {
      setIsOpening(true);
      setTimeout(() => {
        setIsOpened(true);
        onOpen();
      }, 1200);
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto h-[400px] flex items-center justify-center">
      <AnimatePresence>
        {!isOpened && (
          <motion.div
            className="relative w-full cursor-pointer"
            onClick={handleClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Envelope Body */}
            <motion.div
              className="relative w-full h-64 bg-gradient-to-br from-amber-100 to-amber-50 border-4 border-amber-200 rounded-lg shadow-2xl overflow-hidden"
              initial={{ rotateX: 0 }}
            >
              {/* Decorative Pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-4 left-4 w-16 h-16 border-2 border-amber-400 rounded-full" />
                <div className="absolute bottom-4 right-4 w-16 h-16 border-2 border-amber-400 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-amber-400 rotate-45" />
              </div>

              {/* Wax Seal */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-br from-red-600 to-red-800 rounded-full shadow-lg flex items-center justify-center border-4 border-red-900"
                animate={isOpening ? { scale: 0, opacity: 0 } : {}}
                transition={{ duration: 0.5 }}
              >
                <div className="text-amber-100 text-2xl">शुभ</div>
              </motion.div>

              {/* Click instruction */}
              {!isOpening && (
                <motion.div
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 text-amber-700 text-sm"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Click to open
                </motion.div>
              )}
            </motion.div>

            {/* Envelope Flap */}
            <motion.div
              className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-amber-200 to-amber-100 border-4 border-amber-200 origin-top"
              style={{
                clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
              }}
              animate={
                isOpening
                  ? {
                      rotateX: -180,
                      y: -20,
                    }
                  : {}
              }
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Revealed Content */}
      <AnimatePresence>
        {isOpened && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <div className="bg-gradient-to-br from-teal-700 to-teal-900 text-amber-50 p-8 rounded-xl shadow-2xl border-4 border-amber-400 max-w-md w-full">
              <div className="flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 mr-2 text-amber-300" />
                <h3 className="text-2xl text-amber-200">Date Revealed!</h3>
              </div>
              
              <div className="text-center mb-6">
                <p className="text-3xl mb-2">Saturday, June 14, 2026</p>
                <p className="text-xl text-amber-200">7:00 PM onwards</p>
              </div>

              <div className="border-t-2 border-amber-400 pt-6">
                <div className="flex items-start mb-2">
                  <MapPin className="w-5 h-5 mr-2 text-amber-300 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-lg mb-1">Grand Palace Banquet Hall</p>
                    <p className="text-sm text-amber-200">123 Wedding Avenue, Mumbai, Maharashtra</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
