import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface CountdownTimerProps {
  targetDate: Date;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }

      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, [targetDate]);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <motion.div 
      className="flex flex-col items-center gap-3"
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div 
        className="relative rounded-2xl px-6 py-5 flex items-center justify-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(233, 232, 230, 0.9))',
          border: '2px solid rgba(176, 201, 210, 0.35)',
          boxShadow: '0 8px 20px rgba(83, 74, 60, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
          minWidth: '75px'
        }}
      >
        {/* Top accent line */}
        <div 
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{
            background: 'linear-gradient(90deg, transparent, #E8B4A0, transparent)',
          }}
        />
        
        <span 
          className="text-4xl md:text-5xl font-bold leading-none relative z-10" 
          style={{ 
            color: '#8B7355',
            fontFamily: "'Playfair Display', serif"
          }}
        >
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      
      <span 
        className="text-xs md:text-sm font-semibold uppercase tracking-[0.15em]" 
        style={{ color: '#8B7355' }}
      >
        {label}
      </span>
    </motion.div>
  );

  return (
    <div className="relative">
      {/* Decorative background */}
      <div 
        className="absolute inset-0 -m-4 rounded-3xl opacity-10 blur-2xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, #E8B4A0, transparent)',
        }}
      />
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 max-w-3xl mx-auto relative z-10">
        <TimeUnit value={timeLeft.days} label="Days" />
        <TimeUnit value={timeLeft.hours} label="Hours" />
        <TimeUnit value={timeLeft.minutes} label="Minutes" />
        <TimeUnit value={timeLeft.seconds} label="Seconds" />
      </div>
    </div>
  );
}