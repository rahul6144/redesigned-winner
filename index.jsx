import React, { useState, useEffect } from 'react';
import { Heart, Stars, Sparkles, Camera, Quote, Clock, Instagram, Send, Star, Snowflake, Sun, Music, Menu, X, Lock, Unlock, Download, Play } from 'lucide-react';

const App = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mainPassword, setMainPassword] = useState('');
  const [isSiteUnlocked, setIsSiteUnlocked] = useState(false);
  const [secretPassword, setSecretPassword] = useState('');
  const [isSecretUnlocked, setIsSecretUnlocked] = useState(false);
  const [error, setError] = useState('');
  const [scrollY, setScrollY] = useState(0);

  // Updated passwords list
  const allowedPasswords = ["Rahul9973", "rahul9973", "rubi7782", "Rubi7782"];
  const correctSecretPassword = "2009"; // Secret box password remains same as before

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const startDate = new Date('2024-11-19T00:00:00');
    const timer = setInterval(() => {
      const now = new Date();
      const diff = now - startDate;
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMainUnlock = (e) => {
    e.preventDefault();
    if (allowedPasswords.includes(mainPassword)) {
      setIsSiteUnlocked(true);
      setError('');
    } else {
      setError('Galat Code! Access Denied.');
      setMainPassword('');
    }
  };

  const handleSecretUnlock = (e) => {
    e.preventDefault();
    if (secretPassword === correctSecretPassword) {
      setIsSecretUnlocked(true);
      setError('');
    } else {
      setError('Galat Code! Dubara koshish karein.');
      setSecretPassword('');
    }
  };

  const compliments = [
    { id: 1, title: "Tumhari Muskurahat", text: "Tumhari smile poori duniya ko roshan kar sakti hai. Jab tum hasti ho, waqt tham sa jata hai." },
    { id: 2, title: "Tumhari Aankhein", text: "Inme ek sukoon hai, jaise gehra samundar. Har baar dekhta hoon toh kho jata hoon." },
    { id: 3, title: "Tumhara Dil", text: "Itna saaf aur itna pyaara dil aaj ke zamane mein milna mushkil hai. I am so lucky." },
    { id: 4, title: "Tumhara Saath", text: "Tumhare saath hone se har mushkil aasaan lagti hai. Tum meri sabse badi taqat ho." }
  ];

  const specialMemories = [
    {
      id: 1,
      date: "18 December 2024",
      time: "05:52 PM",
      title: "Pehli Mulakat",
      season: "Thand ka Mausam",
      icon: <Snowflake className="text-blue-400" />,
      shayari: "Woh thand ki shaam aur tumhara saath, \nYaad hai mujhe woh pehli mulakat. \nWaqt thama tha us 5:52 ke mod par, \nJab pehli baar hui thi dil se dil ki baat."
    },
    {
      id: 2,
      date: "20 December 2024",
      time: "11:50 AM",
      title: "Dusri Mulakat",
      season: "Khili hui Dhoop",
      icon: <Sun className="text-yellow-500" />,
      shayari: "Subah ki dhoop aur tumhara chehra, \nYaadon par hai sirf tumhara pehra. \n11:50 ka woh lamha bada pyaara tha, \nJab dosti ka rang hone laga thoda gehra."
    }
  ];

  const photos = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    url: `https://picsum.photos/seed/${i + 777}/800/1000`,
    title: `Haseen Yaad #${i + 1}`
  }));

  const videos = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    url: "#", 
    title: `Special Moment Video ${i + 1}`
  }));

  const whatsappMessage = encodeURIComponent("Hey, I was just thinking about us while looking at our special website. I love you! ❤️");

  if (!isSiteUnlocked) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#fff0f3] overflow-hidden p-4">
        <div className="absolute inset-0 pointer-events-none">
           {[...Array(10)].map((_, i) => (
             <Heart key={i} className="absolute text-rose-200 opacity-50 animate-bounce" 
               style={{ 
                 left: `${Math.random() * 100}%`, 
                 top: `${Math.random() * 100}%`,
                 animationDuration: `${2 + Math.random() * 3}s` 
               }} 
             />
           ))}
        </div>
        
        <div className="relative z-10 w-full max-w-md">
          <div className="bg-white/60 backdrop-blur-xl border border-white/80 p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-rose-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
              <Lock className="text-white" size={28} />
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-800 mb-2">Private Access</h2>
            <p className="text-gray-400 text-xs md:text-sm font-serif italic mb-8">Sirf hamare liye...</p>
            
            <form onSubmit={handleMainUnlock}>
              <input 
                type="password" 
                value={mainPassword}
                onChange={(e) => setMainPassword(e.target.value)}
                placeholder="Enter Entry Code..."
                className="w-full px-6 py-4 rounded-2xl border-2 border-rose-50 focus:border-rose-400 outline-none text-center mb-4 bg-white font-serif text-lg md:text-xl tracking-widest"
                autoFocus
              />
              {error && <p className="text-rose-500 text-xs mb-4 font-bold">{error}</p>}
              <button type="submit" className="w-full bg-rose-500 text-white font-black py-4 rounded-2xl shadow-lg hover:bg-rose-600 transition-all uppercase text-[10px] tracking-widest flex items-center justify-center gap-2">
                Open Our World <Unlock size={14} />
              </button>
            </form>
            <p className="mt-8 text-[8px] text-gray-300 uppercase tracking-widest">Eternal Love Connection</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative text-[#4a4a4a] selection:bg-rose-200 scroll-smooth overflow-x-hidden" style={{ background: '#fff0f3' }}>
      
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,182,193,0.5)_0%,_rgba(255,240,245,0)_70%)]"></div>
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="absolute animate-luxury-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 120}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${15 + Math.random() * 15}s`,
            }}
          >
            <Heart size={Math.random() * 20 + 10} fill="#fda4af" className="text-rose-300" />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes luxury-float {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          20% { opacity: 0.5; }
          80% { opacity: 0.5; }
          100% { transform: translateY(-120vh) rotate(360deg); opacity: 0; }
        }
        @keyframes logo-glow {
          0%, 100% { filter: drop-shadow(0 0 5px rgba(244, 63, 94, 0.4)); }
          50% { filter: drop-shadow(0 0 15px rgba(244, 63, 94, 0.8)); }
        }
        .crystal-header { 
          background: rgba(255, 255, 255, 0.75); 
          backdrop-filter: blur(20px) saturate(180%); 
          border-bottom: 1px solid rgba(255, 255, 255, 0.4); 
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
        }
        .nav-link {
          position: relative;
          font-weight: 800;
          letter-spacing: 0.1em;
          transition: all 0.3s ease;
        }
        .nav-link::after {
          content: '❤';
          position: absolute;
          top: -10px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 8px;
          opacity: 0;
          transition: 0.3s;
        }
        .nav-link:hover::after { opacity: 1; top: -14px; }
        .glass-premium { background: rgba(255, 255, 255, 0.65); backdrop-filter: blur(15px); border: 1px solid rgba(255, 255, 255, 0.8); }
      `}</style>

      <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrollY > 30 ? 'h-16 crystal-header' : 'h-20 md:h-24 bg-transparent'}`}>
        <div className="container mx-auto h-full px-4 md:px-10 flex items-center justify-between">
          <div className="flex items-center gap-1 md:gap-2 group cursor-pointer" style={{ animation: 'logo-glow 3s infinite' }}>
            <div className="relative">
              <Heart className="text-rose-500 fill-rose-500 group-hover:scale-110 transition-transform duration-500" size={scrollY > 30 ? 20 : 28} />
              <Sparkles className="absolute -top-1 -right-1 text-yellow-400 animate-pulse" size={10} />
            </div>
            <span className={`font-serif font-black bg-gradient-to-r from-rose-600 to-pink-500 bg-clip-text text-transparent transition-all duration-500 ${scrollY > 30 ? 'text-sm md:text-xl' : 'text-base md:text-3xl'}`}>
              Hamara Jahan
            </span>
          </div>

          <nav className="flex items-center gap-2 md:gap-8 bg-white/40 md:bg-transparent p-1.5 px-3 md:p-0 rounded-full backdrop-blur-md md:backdrop-blur-0">
            {['Kahani', 'Mulakatein', 'Yaadein', 'Tarif'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className={`nav-link uppercase text-gray-600 hover:text-rose-500 transition-colors font-black ${scrollY > 30 ? 'text-[7px] md:text-[10px]' : 'text-[8px] md:text-[11px]'}`}>
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="kahani" className="relative min-h-screen flex items-center justify-center pt-24 md:pt-32 text-center px-6">
        <div className="z-10 w-full max-w-5xl">
          <div className="inline-flex items-center gap-2 bg-white/90 px-4 py-1.5 rounded-full text-rose-500 text-[8px] md:text-[9px] font-black mb-6 md:mb-8 shadow-md border border-rose-50 uppercase tracking-widest animate-bounce">
             <Sparkles size={10} /> our beautiful journey
          </div>
          <h1 className="text-4xl md:text-8xl lg:text-9xl font-serif text-gray-800 mb-6 md:mb-8 leading-[1.1] md:leading-tight tracking-tighter">
            Tum Meri <br /><span className="text-rose-500 italic drop-shadow-2xl">Jaan</span> Ho
          </h1>

          <div className="mb-6 px-4">
            <p className="text-rose-400 font-serif italic text-base md:text-xl">"Jab se tum mile ho, har lamha khaas ho gaya..."</p>
          </div>
          
          <div className="glass-premium p-6 md:p-12 rounded-[2rem] md:rounded-[4rem] shadow-xl inline-flex flex-col items-center mb-8 w-full max-w-3xl border-white/40">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 w-full">
              <div className="flex flex-col"><span className="text-3xl md:text-6xl font-serif font-bold text-gray-800">{timeLeft.days}</span><span className="text-[8px] md:text-[9px] uppercase font-black text-rose-300 tracking-widest">Din</span></div>
              <div className="flex flex-col"><span className="text-3xl md:text-6xl font-serif font-bold text-gray-800">{timeLeft.hours}</span><span className="text-[8px] md:text-[9px] uppercase font-black text-rose-300 tracking-widest">Ghante</span></div>
              <div className="flex flex-col"><span className="text-3xl md:text-6xl font-serif font-bold text-gray-800">{timeLeft.minutes}</span><span className="text-[8px] md:text-[9px] uppercase font-black text-rose-300 tracking-widest">Min</span></div>
              <div className="flex flex-col"><span className="text-3xl md:text-6xl font-serif font-bold text-rose-500 animate-pulse">{timeLeft.seconds}</span><span className="text-[8px] md:text-[9px] uppercase font-black text-rose-300 tracking-widest">Sec</span></div>
            </div>
          </div>

          <div className="space-y-4 px-4">
             <p className="text-[8px] md:text-xs font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-gray-400">Humein saath Jude hue</p>
             <div className="flex justify-center items-center gap-2 md:gap-3 bg-white/50 backdrop-blur px-5 md:px-6 py-2 rounded-full w-max mx-auto border border-rose-100 shadow-sm">
                <Heart size={12} className="text-rose-500 fill-rose-500" />
                <span className="font-serif font-bold text-gray-700 text-sm md:text-base">19 November 2024</span>
                <Heart size={12} className="text-rose-500 fill-rose-500" />
             </div>
             <p className="text-gray-500 font-serif italic max-w-lg mx-auto leading-relaxed text-sm md:text-base">
               Tumhare saath bitaya gaya har ek second mere liye ek tohfa hai. Shukriya meri zindagi mein aane ke liye.
             </p>
          </div>
        </div>
      </section>

      <section id="mulakatein" className="py-16 md:py-24 bg-white/40 backdrop-blur-sm">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-7xl font-serif font-bold text-gray-800 mb-12 md:mb-20">Khaas Mulakatein</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto text-left">
            {specialMemories.map((m) => (
              <div key={m.id} className="relative glass-premium p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] shadow-lg hover:-translate-y-1 transition-all duration-500">
                <div className="absolute -top-5 left-6 md:-top-6 md:left-8 bg-rose-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl shadow-xl flex items-center gap-2 text-xs md:text-base">
                  {m.icon} <span className="font-bold">{m.date}</span>
                </div>
                <div className="mt-6 mb-6 flex justify-between items-center border-b border-rose-50 pb-4">
                  <h3 className="text-lg md:text-xl font-serif font-bold">{m.title}</h3>
                  <span className="text-[8px] md:text-[9px] font-black uppercase text-rose-400 flex items-center gap-1"><Clock size={10}/> {m.time}</span>
                </div>
                <p className="text-gray-600 text-base md:text-lg font-serif italic leading-relaxed whitespace-pre-line">"{m.shayari}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="yaadein" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="mb-12 md:mb-16">
             <div className="inline-flex p-4 md:p-6 rounded-full bg-rose-50 text-rose-500 mb-6 shadow-lg">
               {isSecretUnlocked ? <Unlock size={36} className="md:w-12 md:h-12 animate-bounce" /> : <Lock size={36} className="md:w-12 md:h-12" />}
             </div>
             <h2 className="text-3xl md:text-6xl font-serif font-bold text-gray-800 mb-4">Secret Box</h2>
             <p className="text-gray-400 text-base md:text-lg font-serif italic">Hamari yaadon ka pitara...</p>
          </div>

          {!isSecretUnlocked ? (
            <div className="max-w-md mx-auto">
              <form onSubmit={handleSecretUnlock} className="glass-premium p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] shadow-xl">
                <p className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-rose-400 mb-8">Internal Encryption</p>
                <input 
                  type="password" 
                  value={secretPassword}
                  onChange={(e) => setSecretPassword(e.target.value)}
                  placeholder="Secret Code..."
                  className="w-full px-6 py-4 rounded-2xl border-2 border-rose-50 focus:border-rose-400 outline-none text-center mb-6 bg-white font-serif text-lg md:text-xl tracking-widest"
                />
                <button type="submit" className="w-full bg-rose-500 text-white font-black py-4 rounded-2xl shadow-lg hover:bg-rose-600 transition-all uppercase text-[10px] tracking-widest">Unlock Secret</button>
              </form>
            </div>
          ) : (
            <div className="animate-in fade-in duration-700">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-16 px-2">
                {photos.map((p) => (
                  <div key={p.id} className="relative group overflow-hidden rounded-xl md:rounded-2xl shadow-md border-2 md:border-4 border-white aspect-[4/5]">
                    <img src={p.url} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                       <div className="bg-white text-rose-500 p-2 md:p-3 rounded-full shadow-lg hover:scale-110 transition-transform cursor-pointer"><Download size={16} /></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                {videos.map((v) => (
                  <div key={v.id} className="glass-premium p-6 md:p-8 rounded-2xl md:rounded-3xl text-center border-rose-100 group hover:bg-rose-50 transition-all">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-rose-500 group-hover:text-white transition-colors">
                      <Music size={24} className="md:w-8 md:h-8" />
                    </div>
                    <p className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase mb-4 tracking-widest">{v.title}</p>
                    <div className="flex justify-center gap-3">
                      <div className="bg-rose-500 text-white px-5 md:px-6 py-2 rounded-full text-[8px] md:text-[9px] font-black uppercase shadow-md flex items-center gap-2 hover:bg-rose-600 cursor-pointer">
                        <Download size={10}/> Download
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="tarif" className="py-16 md:py-24 bg-[#fffafb]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-6xl font-serif font-bold text-gray-800 mb-12 md:mb-20 tracking-tighter">Tum Kyun Khaas Ho?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto text-left">
            {compliments.map((item) => (
              <div key={item.id} className="p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] glass-premium shadow-lg hover:bg-rose-500 hover:text-white transition-all duration-500 group">
                <Sparkles size={28} className="text-rose-500 mb-4 md:mb-6 group-hover:text-white" />
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 font-serif">{item.title}</h3>
                <p className="opacity-80 italic font-serif leading-relaxed text-sm md:text-base">"{item.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-40 bg-[#0c0607] text-white text-center relative">
        <div className="container mx-auto px-6 z-10 relative">
          <Quote className="mx-auto mb-6 md:mb-10 text-rose-500 opacity-30 w-12 h-12 md:w-16 md:h-16" />
          <h2 className="text-lg md:text-5xl font-serif italic mb-10 md:mb-12 leading-loose md:leading-relaxed max-w-4xl mx-auto px-2 font-light">
            "Zindagi mein har pal ba
