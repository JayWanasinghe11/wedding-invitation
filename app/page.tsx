'use client';

import { useState, useEffect, useRef } from 'react';

const weddingConfig = {
  groomName: "Kavindu",
  brideName: "Hiruni",
  weddingDate: "December 12, 2026 14:00:00",
  displayDate: "12th December 2026",
  locationName: "Avenue Gardens, Colombo, Sri Lanka",
  googleMapsLink: "https://maps.google.com", 
  bgMusicUrl: "/my-song.mp3",
};

const weddingTimeline = [
  { time: "04:00 PM", title: "The Ceremony", desc: "Exchange of vows at the main altar." },
  { time: "05:30 PM", title: "Cocktail Hour", desc: "Drinks and appetizers on the lawn." },
  { time: "07:00 PM", title: "Grand Dinner", desc: "A gourmet feast followed by toasts." },
  { time: "08:30 PM", title: "The Party", desc: "Dancing and celebration all night long." },
];

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [leaves, setLeaves] = useState<{ id: number; left: string; delay: string; duration: string; size: string }[]>([]);
  
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState('yes');
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpenInvitation = () => {
    setIsClosing(true); 
    setTimeout(() => {
      setIsOpen(true);
      if (audioRef.current) {
        audioRef.current.play().catch(err => console.log(err));
        setIsPlaying(true);
      }
    }, 1000); 
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const generatedLeaves = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${6 + Math.random() * 6}s`,
      size: `${8 + Math.random() * 12}px`
    }));
    setLeaves(generatedLeaves);

    const target = new Date(weddingConfig.weddingDate).getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = target - now;
      if (difference < 0) {
        clearInterval(interval);
        return;
      }
      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#FAF9F5] text-luxury-text relative overflow-x-hidden">
      
      <audio ref={audioRef} src={weddingConfig.bgMusicUrl} loop />

      {isOpen && (
        <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
          {leaves.map((leaf) => (
            <svg 
              key={leaf.id}
              className="leaf opacity-60"
              style={{
                left: leaf.left,
                animationDelay: leaf.delay,
                animationDuration: leaf.duration,
                width: leaf.size,
                height: leaf.size,
                fill: '#8F9779'
              }}
              viewBox="0 0 24 24"
            >
              <path d="M17,8C8,10 5.9,16.17 3.82,21.34C5.71,20.15 10.1,17.43 14.37,13.16C18.64,8.89 21.35,4.5 22.54,2.61C17.37,4.69 11.19,6.71 8,16C11.39,11.39 15.11,8.83 17,8Z" />
            </svg>
          ))}
        </div>
      )}

      {!isOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col justify-between pointer-events-none">
          <div 
            className={`w-full h-1/2 flex flex-col items-center justify-end pb-12 px-4 text-center pointer-events-auto transition-transform duration-[1000ms] [transition-timing-function:cubic-bezier(0.77,0,0.175,1)]
              ${isClosing ? '-translate-y-full' : 'translate-y-0'}`}
            style={{ backgroundImage: 'radial-gradient(#8f9779 0.5px, transparent 0.5px), radial-gradient(#8f9779 0.5px, #faf9f5 0.5px)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px', opacity: '0.98', backgroundColor: '#FAF9F5', borderBottom: '2px double rgba(143,151,121,0.3)' }}
          >
            <div className="w-12 h-12 border border-[#8F9779]/40 rounded-full flex items-center justify-center mb-4 font-serif tracking-widest text-lg bg-white shadow-sm" style={{ color: '#1C2017' }}>⚜️</div>
          </div>

          {!isClosing && (
            <div className="absolute inset-0 flex items-center justify-center z-[110] pointer-events-auto">
              <button 
                onClick={handleOpenInvitation}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-[#8a2525] via-[#a63232] to-[#631414] text-white shadow-[0_10px_30px_rgba(99,20,20,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 flex flex-col items-center justify-center border-2 border-[#ffccd5]/20 cursor-pointer group"
              >
                <span className="text-2xl group-hover:rotate-12 transition-transform duration-300">✉️</span>
                <span className="text-[9px] uppercase tracking-widest font-serif font-bold mt-1 text-[#ffccd5]">Open</span>
              </button>
            </div>
          )}

          <div 
            className={`w-full h-1/2 flex flex-col items-center justify-start pt-12 px-4 text-center pointer-events-auto transition-transform duration-[1000ms] [transition-timing-function:cubic-bezier(0.77,0,0.175,1)]
              ${isClosing ? 'translate-y-full' : 'translate-y-0'}`}
            style={{ backgroundImage: 'radial-gradient(#8f9779 0.5px, transparent 0.5px), radial-gradient(#8f9779 0.5px, #faf9f5 0.5px)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px', opacity: '0.98', backgroundColor: '#FAF9F5', borderTop: '2px double rgba(143,151,121,0.3)' }}
          >
            <h1 className="font-serif text-2xl tracking-widest uppercase font-bold" style={{ color: '#1C2017' }}>You Are Invited</h1>
            <p className="font-cursive text-2xl mt-2" style={{ color: '#4A5340' }}>Wedding of {weddingConfig.brideName} & {weddingConfig.groomName}</p>
          </div>
        </div>
      )}

      {isOpen && (
        <div 
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            borderColor: 'rgba(143, 151, 121, 0.3)',
            boxShadow: '0 10px 30px rgba(28, 32, 23, 0.08)'
          }}
          className="fixed bottom-6 right-6 z-50 py-3 px-5 rounded-2xl backdrop-blur-md flex items-center gap-4 border transition-all duration-300"
        >
          <div className="flex items-end gap-[3px] h-5 w-6">
            {[...Array(4)].map((_, i) => (
              <span 
                key={i}
                style={{ 
                  backgroundColor: '#4A5340',
                  height: isPlaying ? '100%' : '20%',
                  animation: isPlaying 
                    ? `audioWaveform 1.2s ease-in-out ${i * 0.2}s infinite alternate` 
                    : 'none'
                }}
                className="w-[3px] rounded-full transition-all duration-300 transform origin-bottom"
              />
            ))}
          </div>

          <div className="flex flex-col text-left">
            <span className="font-serif text-[11px] font-bold tracking-wider" style={{ color: '#1C2017' }}>
              Wedding Background Score
            </span>
            <span className="text-[9px] uppercase tracking-widest font-semibold mt-0.5 text-gray-400">
              {isPlaying ? 'Now Playing' : 'Playback Paused'}
            </span>
          </div>

          <button 
            onClick={toggleMusic}
            style={{ backgroundColor: '#1C2017' }}
            className="p-2 rounded-full text-white hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            {isPlaying ? (
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5 fill-current ml-0.5" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>
          <style>{`
            @keyframes audioWaveform {
              0% { transform: scaleY(0.2); }
              100% { transform: scaleY(1); }
            }
          `}</style>
        </div>
      )}

      <div className="fixed inset-4 border border-dashed border-[#8F9779]/10 pointer-events-none z-40 rounded-lg" />

      <section className="min-h-screen flex flex-col items-center justify-center px-4 text-center relative overflow-hidden bg-black">
        <div className="absolute inset-0 w-full h-full z-0 opacity-65 overflow-hidden pointer-events-none">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          >
            <source src="/bg-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/15 to-black/40 pointer-events-none" />
        </div>

        <style>{`
          @keyframes textGlowReveal {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
        `}</style>

        <div 
          style={{ animation: 'textGlowReveal 1.2s ease-out forwards' }}
          className="z-10 flex items-center justify-center gap-3 opacity-90 mb-2"
        >
          <span className="text-sm">🌿</span>
          <div className="w-8 h-[1px] bg-white/30" />
          <span className="text-sm">🌿</span>
        </div>

        <p 
          style={{ animation: 'textGlowReveal 1.4s ease-out forwards' }}
          className="font-sans text-xs uppercase tracking-[0.4em] font-bold mb-4 z-10 text-white/90"
        >
          Join Us For The Wedding Of
        </p>

        <h2 
          style={{ animation: 'textGlowReveal 1.8s ease-out forwards' }}
          className="font-serif text-5xl md:text-7xl font-bold my-4 tracking-wide py-2 z-10 text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]"
        >
          {weddingConfig.brideName} <span className="font-cursive text-4xl md:text-5xl block md:inline my-2 md:my-0 mx-2 text-[#E2E5D8]">&</span> {weddingConfig.groomName}
        </h2>

        <div 
          style={{ animation: 'textGlowReveal 2s ease-out forwards' }}
          className="w-16 h-[1px] my-6 z-10 bg-white/30" 
        />

        <p 
          style={{ animation: 'textGlowReveal 2.2s ease-out forwards' }}
          className="font-cursive text-3xl tracking-wide z-10 text-[#E2E5D8] drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
        >
          Eternal Love
        </p>

        <p 
          style={{ animation: 'textGlowReveal 2.4s ease-out forwards' }}
          className="font-serif text-sm tracking-widest uppercase mt-4 z-10 text-white/80"
        >
          {weddingConfig.displayDate}
        </p>
        
        <div className="absolute bottom-10 animate-bounce opacity-50 z-10">
          <span className="text-lg text-white">↓</span>
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-xl mx-auto">
        <p className="font-sans text-xs uppercase tracking-[0.3em] font-bold mb-3" style={{ color: '#4A5340' }}>Our Journey</p>
        <h3 className="font-serif text-3xl mb-6 font-semibold" style={{ color: '#1C2017' }}>Together Forever</h3>
        <p className="font-serif text-base leading-relaxed max-w-md mx-auto" style={{ color: '#333B28' }}>
          Together with their families, we invite you to celebrate our joyful union. Feel free to explore the details of our big celebration below.
        </p>
      </section>

      <section className="py-20 relative text-center overflow-hidden border-y border-[#8F9779]/20 shadow-inner" style={{ backgroundColor: '#FAF9F5' }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] pointer-events-none z-0 rounded-full" style={{ backgroundImage: 'radial-gradient(circle, rgba(143,151,121,0.06) 0%, rgba(250,249,245,0) 70%)' }} />
        <p className="font-sans text-xs uppercase tracking-[0.3em] font-bold mb-8 z-10 relative" style={{ color: '#4A5340' }}>The Celebration Begins In</p>
        <div className="flex justify-center items-center gap-4 max-w-xl mx-auto px-4 z-10 relative">
          {[
            { label: 'Days', value: timeLeft.days },
            { label: 'Hours', value: timeLeft.hours },
            { label: 'Minutes', value: timeLeft.minutes },
            { label: 'Seconds', value: timeLeft.seconds },
          ].map((block, idx) => (
            <div 
              key={idx} 
              className="flex flex-col items-center w-24 py-5 rounded-2xl border backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:shadow-xl group"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.65)',
                borderColor: 'rgba(143, 151, 121, 0.25)',
                boxShadow: '0 10px 30px -10px rgba(143, 151, 121, 0.12)'
              }}
            >
              <span className="font-serif text-3xl md:text-4xl font-bold tracking-tight transition-transform duration-300 group-hover:scale-105" style={{ color: '#1C2017' }}>
                {String(block.value).padStart(2, '0')}
              </span>
              <div className="w-6 h-[1px] my-2 opacity-30 transition-all duration-300 group-hover:w-10" style={{ backgroundColor: '#8F9779' }} />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">{block.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 max-w-md mx-auto">
        <style>{`
          .timeline-item-hide {
            opacity: 0;
            transform: translateY(40px) scale(0.96);
            transition: all 0.8s cubic-bezier(0.25, 1, 0.5, 1);
          }
          .timeline-item-show {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        `}</style>
        <p className="font-sans text-xs uppercase tracking-[0.3em] font-bold text-center mb-3" style={{ color: '#4A5340' }}>Programme Du Jour</p>
        <h3 className="font-serif text-3xl text-center mb-14 font-semibold tracking-wide" style={{ color: '#1C2017' }}>Wedding Timeline</h3>
        <div className="relative border-l text-left pl-6 ml-4 space-y-10" style={{ borderColor: 'rgba(143,151,121,0.3)' }}>
          {weddingTimeline.map((item, idx) => (
            <TimelineItem key={idx} item={item} />
          ))}
        </div>
      </section>

      <section className="py-24 px-4 bg-white/40 border-t text-center backdrop-blur-sm" style={{ borderColor: 'rgba(143,151,121,0.1)' }}>
        <p className="font-sans text-xs uppercase tracking-[0.3em] font-bold mb-3" style={{ color: '#4A5340' }}>Captured Moments</p>
        <h3 className="font-serif text-3xl mb-12 font-semibold tracking-wide" style={{ color: '#1C2017' }}>Love In Frames</h3>
        <GalleryCarousel />
      </section>

      <section className="py-24 px-4 text-center max-w-2xl mx-auto">
        <p className="font-sans text-xs uppercase tracking-[0.3em] font-bold mb-3" style={{ color: '#4A5340' }}>Join Us At</p>
        <h3 className="font-serif text-3xl mb-10 font-semibold tracking-wide" style={{ color: '#1C2017' }}>Our Venue</h3>
        <div className="bg-white border p-6 md:p-8 rounded-2xl shadow-[0_15px_40px_rgba(143,151,121,0.06)] max-w-xl mx-auto relative overflow-hidden" style={{ borderColor: 'rgba(143,151,121,0.3)' }}>
          <span className="text-3xl mb-2 block">📍</span>
          <h4 className="font-serif text-xl font-bold mb-1" style={{ color: '#1C2017' }}>Avenue Gardens</h4>
          <p className="font-sans text-sm tracking-wide text-gray-500 mb-6">{weddingConfig.locationName}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-xs mx-auto">
            <a href={weddingConfig.googleMapsLink} target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-gradient-to-r from-[#556B2F] to-[#8F9779] text-white font-serif uppercase tracking-widest text-xs font-bold rounded-lg shadow-md hover:scale-102 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2">
              <span>Open In Maps</span> 🗺️
            </a>
            <button onClick={() => alert("Event added to calendar!")} className="w-full py-3 border font-serif uppercase tracking-widest text-xs font-bold rounded-lg bg-transparent hover:bg-[#FAF9F5] transition-colors cursor-pointer" style={{ color: '#1C2017', borderColor: 'rgba(143,151,121,0.5)' }}>
              Add To Calendar 📅
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 max-w-md mx-auto text-center">
        <span className="text-3xl mb-2 block">✉️</span>
        <h3 className="font-serif text-3xl mb-2 font-semibold tracking-wide" style={{ color: '#1C2017' }}>Please Confirm</h3>
        <p className="font-cursive text-2xl mb-10" style={{ color: '#333B28' }}>Kindly reply by December 1, 2026</p>
        <form 
          onSubmit={async (e) => {
            e.preventDefault();
            setLoading(true);
            try {
              const res = await fetch('/api/rsvp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, attendance, guests: '1' }),
              });
              const data = await res.json();
              if (data.status === 'success') {
                setShowModal(true);
                setName(''); 
              } else {
                alert("Submission failed. Please try again.");
              }
            } catch (err) {
              alert("Network error. Please try again.");
            } finally {
              setLoading(false);
            }
          }}
          className="bg-white border-2 p-8 rounded-2xl text-left shadow-[0_20px_50px_rgba(143,151,121,0.12)] flex flex-col gap-6"
          style={{ borderColor: 'rgba(143,151,121,0.4)' }}
        >
          <div>
            <label className="block text-xs uppercase tracking-widest mb-2 font-serif font-bold" style={{ color: '#1C2017' }}>Your Name</label>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" style={{ color: '#1C2017', backgroundColor: '#FAF9F5', border: '1px solid rgba(143,151,121,0.4)' }} className="w-full p-4 rounded-xl placeholder-gray-500 focus:outline-none focus:border-[#1C2017] focus:ring-1 focus:ring-[#1C2017] text-sm transition-all shadow-inner font-medium" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest mb-2 font-serif font-bold" style={{ color: '#1C2017' }}>Attendance</label>
            <div className="flex gap-6 mt-1">
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer transition-colors" style={{ color: '#1C2017' }}>
                <input type="radio" name="attendance" value="yes" checked={attendance === 'yes'} onChange={() => setAttendance('yes')} className="w-4 h-4" style={{ accentColor: '#1C2017' }} /> Joyfully Accept
              </label>
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer transition-colors" style={{ color: '#1C2017' }}>
                <input type="radio" name="attendance" value="no" checked={attendance === 'no'} onChange={() => setAttendance('no')} className="w-4 h-4" style={{ accentColor: '#1C2017' }} /> Regretfully Decline
              </label>
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-4 mt-3 bg-gradient-to-r from-[#556B2F] via-[#8F9779] to-[#556B2F] text-white font-serif font-bold rounded-xl shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 tracking-widest uppercase text-xs cursor-pointer disabled:opacity-50">
            {loading ? 'Sending Reply...' : 'Send Reply ✉️'}
          </button>
        </form>
        <p className="text-[10px] mt-24 uppercase tracking-[0.25em] font-semibold" style={{ color: '#333B28' }}>Wedding Invitation App by JayXcode App</p>
      </section>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-[110] flex items-center justify-center p-4 backdrop-blur-sm transition-all duration-500">
          <div className="bg-white border p-10 rounded-2xl max-w-sm text-center shadow-2xl" style={{ borderColor: 'rgba(143,151,121,0.3)' }}>
            <span className="text-5xl block mb-4">🌿</span>
            <h3 className="font-serif text-xl mb-2 font-bold uppercase tracking-wider" style={{ color: '#1C2017' }}>Reply Received!</h3>
            <p className="font-sans text-sm text-gray-500 mb-6 leading-relaxed">Thank you so much! Your response has been securely logged in our guest management sheet. See you at Avenue Gardens!</p>
            <button onClick={() => setShowModal(false)} className="px-6 py-2.5 bg-gradient-to-r from-[#556B2F] to-[#8F9779] text-white font-serif text-xs tracking-wider uppercase font-bold rounded-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-md">Close Window</button>
          </div>
        </div>
      )}
    </main>
  );
}

function TimelineItem({ item }: { item: { time: string; title: string; desc: string } }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setIsVisible(true); else setIsVisible(false); });
    }, { threshold: 0.1 });
    if (domRef.current) observer.observe(domRef.current);
    return () => { if (domRef.current) observer.unobserve(domRef.current); };
  }, []);
  return (
    <div ref={domRef} className={`relative group timeline-item-hide ${isVisible ? 'timeline-item-show' : ''}`}>
      <div className="absolute -left-[31px] top-1 bg-[#FAF9F5] border-2 w-4 h-4 rounded-full group-hover:bg-[#1C2017] transition-colors duration-300 shadow-sm" style={{ borderColor: '#8F9779' }} />
      <span className="font-serif text-xs font-bold tracking-wider bg-white border px-2 py-1 rounded shadow-sm" style={{ color: '#1C2017', borderColor: 'rgba(143,151,121,0.2)' }}>{item.time}</span>
      <h4 className="font-serif text-lg font-semibold mt-3 group-hover:text-[#1C2017] transition-colors" style={{ color: '#1C2017' }}>{item.title}</h4>
      <p className="font-sans text-sm text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
    </div>
  );
}

function GalleryCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const images = [
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200",
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200",
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200"
  ];
  useEffect(() => {
    const timer = setInterval(() => { setActiveIndex((prev) => (prev + 1) % images.length); }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);
  return (
    <div className="max-w-4xl mx-auto h-[320px] md:h-[550px] rounded-2xl overflow-hidden border-4 border-white shadow-2xl relative bg-gray-100 group">
      {images.map((imgUrl, index) => (
        <div key={index} style={{ opacity: activeIndex === index ? 1 : 0, transition: 'opacity 1.5s ease-in-out' }} className="absolute inset-0 w-full h-full">
          <img src={imgUrl} alt={`Gallery Slide ${index + 1}`} className="w-full h-full object-cover transition-transform duration-[4000ms] ease-out scale-100 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
        </div>
      ))}
      <div className="absolute inset-4 border border-white/20 pointer-events-none rounded-xl" />
    </div>
  );
}