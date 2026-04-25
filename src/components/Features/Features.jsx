import React from 'react';

const Features = () => {
  const cards = [
    {
      title: "Farzandlari va nevaralari ko'p bo'lgan oilalar",
      desc: "uchun atiga bitta to'plam orqali ko'plab bolalar o'rganishi mumkin",
      bg: "bg-[#EBF2FF]",
      color: "#8B5CF6",
      emoji: "👨‍👩‍👧‍👦" 
    },
    {
      title: "Qayta va qayta kursga pul",
      desc: "to'lab charchagan ota-onalar uchun",
      bg: "bg-[#FFF0E5]",
      color: "#FF6B6B",
      emoji: "💳" 
    },
    {
      title: "Qayta va qayta kurslarga pul",
      desc: "sarflashni yechimi qidirganlar uchun",
      bg: "bg-[#F3E8FF]",
      color: "#A855F7",
      emoji: "🔍" 
    },
    {
      title: "Jahon Tillarni til egalaridan",
      desc: "(native speaker) o'rganmoqchi bo'lganlar uchun.",
      bg: "bg-[#F9FFDB]",
      color: "#C0D600",
      emoji: "🌐" 
    },
    {
      title: "Qiziqarli o'yinlar, mashqlar hamda ashulalar",
      desc: "yordamida o'rganishni hohlovchilar uchun.",
      bg: "bg-[#E8FFF3]",
      color: "#00D95A",
      emoji: "🚩" 
    }
  ];

  return (
    <section className="w-full py-20 bg-[#FBFAFF] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Sarlavha */}
          <div className="flex flex-col justify-start pt-6">
            <h2 className="text-[#56428E] text-[38px] md:text-[48px] font-[1000] leading-[1.1] italic uppercase tracking-tighter">
              ROBOT USTOZ <br /> KIMLAR UCHUN <br /> FOYDALI.
            </h2>
            <p className="mt-6 text-gray-400 font-bold italic text-lg leading-snug max-w-[300px]">
              Barcha yoshdagi shu tillarga qiziqadigan barchaga kurslarimiz foydali bo'ladi
            </p>
          </div>

          

          {cards.map((card, index) => (
            <Card key={index} card={card} />
          ))}
          
        </div>
      </div>

      {/* Lenta */}
      <div className="relative h-[220px] mt-24 flex items-center justify-center">
        <div className="absolute w-[150%] bg-[#9C3FE4] py-6 -rotate-[4deg] shadow-2xl z-20 flex overflow-hidden">
          <div className="flex animate-marquee gap-10 whitespace-nowrap">
            {[1, 2, 3, 4].map((i) => (
              <span key={i} className="text-white font-[1000] text-xl md:text-2xl italic uppercase tracking-widest">
                ANGELFACES TO'PLAMINI 10% CHEGIRMA BILAN SOTIB OLING. &nbsp;&nbsp; ● &nbsp;&nbsp;
              </span>
            ))}
          </div>
        </div>
        <div className="absolute w-[150%] bg-gradient-to-r from-[#21A1E1] to-[#42C87A] py-6 rotate-[2deg] shadow-lg z-10 flex overflow-hidden">
          <div className="flex animate-marquee2 gap-10 whitespace-nowrap">
            {[1, 2, 3, 4].map((i) => (
              <span key={i} className="text-white font-[1000] text-xl md:text-2xl italic uppercase tracking-widest">
                ANGELFACES TO'PLAMINI 10% CHEGIRMA BILAN SOTIB OLING. &nbsp;&nbsp; ● &nbsp;&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Card = ({ card }) => (
  <div className={`${card.bg} rounded-[45px] p-10 min-h-[300px] relative overflow-hidden flex flex-col justify-start transition-all duration-300 hover:scale-[1.02] shadow-sm`}>
    
    {/* Emoji Ikonka */}
    <div className="mb-6 text-[45px] relative z-10">
      {card.emoji}
    </div>
    
    <h3 className="text-[21px] font-[1000] italic leading-tight mb-4 relative z-10" style={{ color: card.color }}>
      {card.title}
    </h3>
    
    <p className="text-gray-500 font-[700] italic text-[15px] leading-relaxed relative z-10">
      {card.desc}
    </p>

    {/* Orqadagi katta emoj*/}
    <div className="absolute -bottom-4 -right-4 text-[120px] opacity-[0.07] pointer-events-none select-none">
      {card.emoji}
    </div>
    
    {/* Blur effekti */}
    <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-white/40 rounded-full blur-3xl"></div>
  </div>
);

export default Features;