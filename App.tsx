import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin } from 'lucide-react';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { CountdownTimer } from './components/CountdownTimer';
import { generateICS, downloadICS } from './utils/calendar';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import ganeshaImage from 'figma:asset/5c0bdcb250576622a51f590acca38ec4a338ad9d.png';

function App() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  // Wedding details
  const weddingDate = new Date('2026-05-25T11:56:00');
  const receptionDate = new Date('2026-05-28T17:30:00');
  const weddingLocation = 'Qatar Auditorium, Thirunavaya, Malappuram';
  const receptionLocation = 'Comet Hall, Al-Saj, Kazhakkoottam, Thiruvananthapuram';

  const handleAddWeddingToCalendar = () => {
    const icsContent = generateICS(
      'Wedding Ceremony - Ananthu & Anagha',
      'Join us for the wedding ceremony of Ananthu and Anagha. Muhurtham: Between 11:56 am & 12:46 pm',
      weddingLocation,
      weddingDate,
      new Date(weddingDate.getTime() + 50 * 60 * 1000)
    );
    downloadICS(icsContent, 'wedding-ceremony.ics');
  };

  const handleAddReceptionToCalendar = () => {
    const icsContent = generateICS(
      'Bride Groom Reception - Ananthu & Anagha',
      'Join us for the bride groom reception of Ananthu and Anagha',
      receptionLocation,
      receptionDate,
      new Date(receptionDate.getTime() + 4 * 60 * 60 * 1000)
    );
    downloadICS(icsContent, 'wedding-reception.ics');
  };

  const handleLocationClick = (location: string) => {
    const encodedLocation = encodeURIComponent(location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedLocation}`, '_blank');
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ 
      background: 'linear-gradient(135deg, #E9E8E6 0%, #F5F3F1 50%, #EBE9E7 100%)',
      fontFamily: "'Poppins', sans-serif",
      color: '#2B2419'
    }}>
      {/* Falling Flowers Animation */}
      <div className="fixed inset-0 pointer-events-none z-[2] overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-7 h-7 rounded-full opacity-75"
            style={{
              left: `${(i + 1) * 10}%`,
              top: '-10vh',
              background: `radial-gradient(circle at 30% 30%, #E8B4A0 0%, #E0A892 40%, #D89E85 70%, #D09478 100%)`,
              boxShadow: '0 4px 12px rgba(232, 180, 160, 0.3), inset 0 0 8px rgba(255, 255, 255, 0.4)',
              filter: 'drop-shadow(0 2px 4px rgba(208, 148, 120, 0.2))',
              animation: `flowerFall ${12 + i * 2}s linear ${-i * 2}s infinite`,
              transform: `scale(${0.78 + (i % 3) * 0.15})`
            }}
          />
        ))}
      </div>

      {/* Floral Side Borders */}
      <div className="fixed left-0 top-0 bottom-0 w-28 z-0 pointer-events-none opacity-20 hidden md:block">
        <svg className="h-full w-full" viewBox="0 0 100 800" preserveAspectRatio="xMidYMid slice">
          {[...Array(8)].map((_, i) => (
            <g key={i} transform={`translate(50, ${i * 100 + 50})`}>
              <path d="M0,0 Q10,-20 0,-40 Q-10,-20 0,0 Z" fill="#8ABACC" opacity="0.8"/>
              <circle cx="0" cy="-20" r="6" fill="#E8B4A0" opacity="0.9"/>
            </g>
          ))}
        </svg>
      </div>
      <div className="fixed right-0 top-0 bottom-0 w-28 z-0 pointer-events-none opacity-20 hidden md:block" style={{ transform: 'scaleX(-1)' }}>
        <svg className="h-full w-full" viewBox="0 0 100 800" preserveAspectRatio="xMidYMid slice">
          {[...Array(8)].map((_, i) => (
            <g key={i} transform={`translate(50, ${i * 100 + 50})`}>
              <path d="M0,0 Q10,-20 0,-40 Q-10,-20 0,0 Z" fill="#8ABACC" opacity="0.8"/>
              <circle cx="0" cy="-20" r="6" fill="#E8B4A0" opacity="0.9"/>
            </g>
          ))}
        </svg>
      </div>

      {/* Entry Card */}
      {!envelopeOpened && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-20 grid place-items-center"
          style={{
            background: 'linear-gradient(135deg, rgba(83, 74, 60, 0.97) 0%, rgba(70, 62, 50, 0.95) 100%)'
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md mx-4 p-8 text-center rounded-3xl shadow-2xl backdrop-blur-md"
            style={{
              background: 'linear-gradient(135deg, rgba(233, 232, 230, 0.98), rgba(245, 243, 241, 0.99))',
              border: '1px solid rgba(176, 201, 210, 0.3)',
              boxShadow: '0 25px 60px rgba(83, 74, 60, 0.3)'
            }}
          >
            {/* Removed Ganesha Image container */}

            <p className="uppercase tracking-[0.28em] text-xs font-semibold mb-6" style={{ color: '#8B7355' }}>
              Wedding Invitation
            </p>

            <div className="my-8">
              <h1 className="text-6xl md:text-7xl leading-tight mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontStyle: 'italic', color: '#8B7355' }}>
                Ananthu
              </h1>
              <span className="block my-3 text-2xl" style={{ color: '#8ABACC' }}>&</span>
              <h1 className="text-6xl md:text-7xl leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontStyle: 'italic', color: '#8B7355' }}>
                Anagha
              </h1>
            </div>

            <p className="text-base my-6" style={{ color: '#3D362E', fontWeight: 500 }}>Tap below to open the invitation</p>

            <button
              onClick={() => setEnvelopeOpened(true)}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium uppercase tracking-wider rounded-full text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              style={{
                background: 'linear-gradient(135deg, #E8B4A0 0%, #D89E85 100%)',
                boxShadow: '0 12px 28px rgba(232, 180, 160, 0.35)'
              }}
            >
              Open Invitation
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Section with Temple Arch */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: envelopeOpened ? 1 : 0 }}
          className="min-h-screen py-12 px-4 grid place-items-center"
        >
          <div className="w-full max-w-4xl mx-auto">
            {/* Temple Frame */}
            <div
              className="relative p-8 rounded-[40px] backdrop-blur-sm"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(233, 232, 230, 0.85))',
                border: '2px solid rgba(176, 201, 210, 0.3)',
                boxShadow: '0 25px 60px rgba(83, 74, 60, 0.15)'
              }}
            >
              {/* Coral Candy Accents */}
              <div
                className="absolute left-4 top-6 bottom-6 w-5 rounded-xl"
                style={{
                  background: 'linear-gradient(180deg, #E8B4A0 0%, #D89E85 50%, #CE8870 100%)',
                  boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.3), 0 6px 16px rgba(232, 180, 160, 0.25)'
                }}
              />
              <div
                className="absolute right-4 top-6 bottom-6 w-5 rounded-xl"
                style={{
                  background: 'linear-gradient(180deg, #E8B4A0 0%, #D89E85 50%, #CE8870 100%)',
                  boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.3), 0 6px 16px rgba(232, 180, 160, 0.25)'
                }}
              />

              {/* Header Badge */}
              <div
                className="absolute left-1/2 -translate-x-1/2 -top-4 px-8 py-3 rounded-full text-center text-xs font-semibold uppercase tracking-[0.22em] shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #8B7355 0%, #6E5C48 100%)',
                  color: '#E9E8E6',
                  boxShadow: '0 12px 28px rgba(139, 115, 85, 0.4)'
                }}
              >
                Sacred Union
              </div>

              {/* Main Card */}
              <div
                className="relative mx-auto max-w-2xl px-8 md:px-12 pt-12 pb-10 text-center rounded-3xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.6)',
                  boxShadow: '0 20px 40px rgba(83, 74, 60, 0.1)'
                }}
              >
                {/* Decorative Border */}
                <div 
                  className="absolute inset-0 rounded-3xl pointer-events-none"
                  style={{
                    border: '1px solid',
                    borderImage: 'linear-gradient(135deg, rgba(138, 186, 204, 0.3), rgba(232, 180, 160, 0.4), rgba(138, 186, 204, 0.3)) 1'
                  }}
                />

                {/* Removed Ganesha Image and Mantra */}

                <p className="text-base md:text-lg mb-6 mt-4" style={{ color: '#3D362E', fontWeight: 500 }}>
                 Join us as we celebrate love, laughter, and a day to remember
                </p>

                {/* Names */}
                <div className="my-8">
                  <h2 className="text-5xl md:text-7xl leading-tight mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontStyle: 'italic', color: '#8B7355' }}>
                    Ananthu
                  </h2>
                  <div 
                    className="inline-block my-3 text-xl md:text-2xl px-5 py-1.5 rounded-full"
                    style={{ 
                      background: 'linear-gradient(135deg, #8ABACC, #7AACBE)',
                      color: '#8B7355',
                      fontWeight: 500
                    }}
                  >
                    &
                  </div>
                  <h2 className="text-5xl md:text-7xl leading-tight mt-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontStyle: 'italic', color: '#8B7355' }}>
                    Anagha
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Wedding Details Section */}
        {envelopeOpened && (
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="py-8 px-4"
          >
            <div className="max-w-4xl mx-auto text-center">
              <p className="uppercase tracking-[0.3em] text-xs font-semibold mb-2" style={{ color: '#8B7355' }}>
                Wedding Ceremony
              </p>
              <h2 className="text-4xl md:text-6xl mb-6" style={{ fontFamily: "'Playfair Display', serif", color: '#8B7355', fontWeight: 600 }}>
                Save The Date
              </h2>

              {/* Date Badge */}
              <div
                className="inline-block px-10 md:px-14 py-4 md:py-6 rounded-full mb-6 shadow-xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(233, 232, 230, 0.9))',
                  border: '2px solid rgba(138, 186, 204, 0.3)',
                  boxShadow: '0 20px 50px rgba(139, 115, 85, 0.15)'
                }}
              >
                <span className="block text-2xl md:text-3xl font-medium" style={{ color: '#8B7355' }}>25 May 2026</span>
              </div>

              {/* Add to Calendar Button */}
              <div className="mb-6">
                <button
                  onClick={handleAddWeddingToCalendar}
                  className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 rounded-full text-white font-medium transition-all hover:scale-105 hover:shadow-xl"
                  style={{
                    background: 'linear-gradient(135deg, #E8B4A0 0%, #D89E85 100%)',
                    boxShadow: '0 12px 28px rgba(232, 180, 160, 0.35)'
                  }}
                >
                  <Calendar className="w-5 h-5" />
                  Add to Calendar
                </button>
              </div>

              {/* Wedding Card */}
              <article
                className="max-w-2xl mx-auto p-10 rounded-3xl relative"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(233, 232, 230, 0.9))',
                  border: '1px solid rgba(176, 201, 210, 0.25)',
                  boxShadow: '0 25px 60px rgba(83, 74, 60, 0.12)'
                }}
              >
                {/* Icon Badge */}
                <div
                  className="w-20 h-20 mx-auto mb-6 rounded-full grid place-items-center"
                  style={{
                    background: 'linear-gradient(135deg, #8ABACC, #7AACBE)',
                    boxShadow: '0 10px 25px rgba(138, 186, 204, 0.3)'
                  }}
                >
                  <Calendar className="w-8 h-8" style={{ color: '#8B7355' }} />
                </div>

                <h3 className="text-4xl mb-8 font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: '#8B7355' }}>
                  Wedding Details
                </h3>

                <div className="space-y-2 text-lg relative z-10" style={{ color: '#3D362E' }}>
                  <div className="font-medium">Date: Monday, 25 May 2026</div>
                  <div className="font-semibold mt-4" style={{ color: '#E8B4A0' }}>Muhurtham: 11:56 am - 12:46 pm</div>
                </div>

                {/* Location */}
                <div className="mt-10 relative z-10">
                  <p className="uppercase tracking-[0.3em] text-xs font-semibold mb-3" style={{ color: '#8B7355' }}>
                    Venue
                  </p>
                  <h3 className="text-3xl mb-2 font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: '#8B7355' }}>
                    Qatar Auditorium
                  </h3>
                  <p className="text-base" style={{ color: '#6B6558' }}>Thirunavaya, Malappuram</p>
                  
                  <button
                    onClick={() => handleLocationClick(weddingLocation)}
                    className="mt-7 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-medium transition-all hover:scale-105"
                    style={{
                      background: 'rgba(255, 255, 255, 0.8)',
                      color: '#8B7355',
                      border: '1px solid rgba(138, 186, 204, 0.3)',
                      boxShadow: '0 8px 20px rgba(139, 115, 85, 0.08)'
                    }}
                  >
                    <MapPin className="w-5 h-5" />
                    View Location
                  </button>
                </div>
              </article>

              {/* Countdown Timer */}
              <div
                className="mt-8 p-6 md:p-10 rounded-3xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(233, 232, 230, 0.9))',
                  border: '1px solid rgba(176, 201, 210, 0.25)',
                  boxShadow: '0 25px 60px rgba(83, 74, 60, 0.12)'
                }}
              >
                <p className="uppercase tracking-[0.3em] text-xs font-semibold mb-2" style={{ color: '#8B7355' }}>
                  Countdown
                </p>
                <h3 className="text-3xl md:text-4xl mb-6 font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: '#8B7355' }}>
                  Celebration Begins In
                </h3>
                <CountdownTimer targetDate={weddingDate} />
              </div>
            </div>
          </motion.section>
        )}

        {/* Reception Section */}
        {envelopeOpened && (
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="py-8 px-4"
          >
            <div className="max-w-4xl mx-auto text-center">
              <p className="uppercase tracking-[0.3em] text-xs font-semibold mb-2" style={{ color: '#8B7355' }}>
                Bride Groom Reception
              </p>
              <h2 className="text-4xl md:text-6xl mb-6" style={{ fontFamily: "'Playfair Display', serif", color: '#8B7355', fontWeight: 600 }}>
                Join Us For The Celebration
              </h2>

              {/* Reception Card */}
              <article
                className="max-w-2xl mx-auto p-6 md:p-10 rounded-3xl relative"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(233, 232, 230, 0.9))',
                  border: '1px solid rgba(138, 186, 204, 0.25)',
                  boxShadow: '0 25px 60px rgba(139, 115, 85, 0.12)'
                }}
              >
                <div className="space-y-2 text-lg relative z-10 mb-8" style={{ color: '#3D362E' }}>
                  <div className="font-medium">Date: Thursday, 28 May 2026</div>
                  <div className="font-semibold" style={{ color: '#E8B4A0' }}>Time: 5:30 pm to 9:30 pm</div>
                </div>

                {/* Location */}
                <div className="mt-10 relative z-10">
                  <p className="uppercase tracking-[0.3em] text-xs font-semibold mb-3" style={{ color: '#8B7355' }}>
                    Venue
                  </p>
                  <h3 className="text-3xl mb-2 font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: '#8B7355' }}>
                    Comet Hall, Al-Saj
                  </h3>
                  <p className="text-base" style={{ color: '#6B6558' }}>Kazhakkoottam, Thiruvananthapuram</p>
                  
                  <div className="flex flex-wrap justify-center gap-4 mt-8">
                    <button
                      onClick={handleAddReceptionToCalendar}
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-medium transition-all hover:scale-105 hover:shadow-xl"
                      style={{
                        background: 'linear-gradient(135deg, #E8B4A0 0%, #D89E85 100%)',
                        boxShadow: '0 12px 28px rgba(232, 180, 160, 0.35)'
                      }}
                    >
                      <Calendar className="w-5 h-5" />
                      Add to Calendar
                    </button>
                    
                    <button
                      onClick={() => handleLocationClick(receptionLocation)}
                      className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-medium transition-all hover:scale-105"
                      style={{
                        background: 'rgba(255, 255, 255, 0.8)',
                        color: '#8B7355',
                        border: '1px solid rgba(138, 186, 204, 0.3)',
                        boxShadow: '0 8px 20px rgba(139, 115, 85, 0.08)'
                      }}
                    >
                      <MapPin className="w-5 h-5" />
                      View Location
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </motion.section>
        )}

        {/* Footer Message */}
        {envelopeOpened && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="py-16 px-4 pb-24"
          >
            <div className="max-w-2xl mx-auto text-center">
              <div
                className="p-10 rounded-3xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(233, 232, 230, 0.9))',
                  border: '1px solid rgba(176, 201, 210, 0.25)',
                  boxShadow: '0 25px 60px rgba(83, 74, 60, 0.12)'
                }}
              >
                <p className="text-lg leading-relaxed mb-4" style={{ color: '#8B7355' }}>
With grateful hearts, we cherish your love and support as we begin this journey. Can’t wait to celebrate with you               
                </p>   
              </div>
            </div>
          </motion.section>
        )}
      </div>

      <style>{`
        @keyframes flowerFall {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(0deg);
          }
          100% {
            transform: translate3d(-24px, 115vh, 0) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}

export default App;