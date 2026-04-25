import React from 'react';

// Rasmlar importi
import book1 from '../../assets/book1.png'; 
import book2 from '../../assets/Books 2.png';
import book3 from '../../assets/book3.png';
import step1 from '../../assets/icon1.png';
import step2 from '../../assets/icon2.png';
import step3 from '../../assets/icon3.png';
import step4 from '../../assets/icon4.png';

const BooksSection = () => {
  return (
    <section className="w-full py-10 md:py-20 bg-[#FBFAFF] relative overflow-hidden">
      
      {/* ---  4 TA IKONKA --- */}
      <div className="max-w-[1200px] mx-auto px-6 mb-16 md:mb-32">
        <h2 className="text-[#56428E] text-2xl md:text-[42px] font-[1000] italic uppercase leading-tight mb-12 md:text-left text-center">
          AUDIO KURS KIMLAR <br className="hidden md:block" /> UCHUN FOYDALI?
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {[
            { img: step1, text: "Farzandlari va nevaralari ko'p bo'lgan oilalar uchun atiga bitta to'plam orqali ko'plab bolalar o'rganishi mumkin" },
            { img: step2, text: "Qayta va qayta kursga pul to'lab charchagan ota-onalar uchun" },
            { img: step3, text: "Jahon tillarini til egalaridan (native speaker) o'rganmoqchi bo'lganlar uchun" },
            { img: step4, text: "Qiziqarli o'yinlar, mashqlar hamda ashulalar yordamida o'rganishni hohlovchilar uchun" }
          ].map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 md:w-24 md:h-24 mb-6 flex items-center justify-center transition-transform group-hover:scale-110">
                <img src={item.img} alt={`step${index}`} className="max-w-full max-h-full object-contain" />
              </div>
              <p className="text-gray-400 text-sm md:text-[15px] font-bold italic leading-tight px-2">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/*  BUYURTMA VA NARX --- */}
      <div className="max-w-[1240px] mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        
        {/* CHAP */}
        <div className="bg-[#EBF2FF] rounded-[30px] md:rounded-[45px] p-8 md:p-12 relative overflow-hidden flex flex-col justify-between min-h-[450px] md:min-h-[550px]">
          <div className="relative z-20">
            <h3 className="text-[#56428E] text-[30px] md:text-[50px] font-[1000] italic uppercase leading-[1.1] md:leading-[0.9]">
              SIZNING <br className="md:hidden" /> CHEGIRMANGIZ <br /> 
              <span className="text-[#FF80AB]">10%</span>
            </h3>

            <div className="mt-6 md:mt-8 space-y-1">
              <p className="text-[#56428E] font-bold italic text-base md:text-lg">
                Chegirma boshlanadi: <span className="text-black">25 mart</span>
              </p>
              <p className="text-[#56428E] font-bold italic text-base md:text-lg">
                Chegirma tugaydi: <span className="text-black">24 aprel</span>
              </p>
            </div>

            <div className="mt-8 md:mt-12">
              <h4 className="text-[#56428E] text-xl md:text-[26px] font-[1000] italic mb-1 md:mb-2">Audio kurs narxi</h4>
              <p className="text-[#FFB8B8] text-2xl md:text-[28px] font-black italic line-through decoration-2 md:decoration-4 opacity-70">
                1.200.000 so'm
              </p>
              <p className="text-[#FF6B6B] text-[32px] md:text-[38px] font-[1000] italic leading-none">
                533.000 so'm
              </p>
            </div>
          </div>

          {/* Kitoblar- Mobil uchun o'lchami */}
          <div className="absolute -right-4 -bottom-6 md:right-[-20px] md:bottom-[-30px] scale-75 md:scale-100 w-[280px] md:w-[320px] h-[300px] md:h-[350px] z-10 pointer-events-none">
            <img src={book3} className="absolute right-4 bottom-10 w-[140px] md:w-[180px] rotate-[15deg] z-10" alt="book" />
            <img src={book2} className="absolute right-12 bottom-6 w-[160px] md:w-[200px] rotate-[5deg] z-20" alt="book" />
            <img src={book1} className="absolute right-24 bottom-4 w-[180px] md:w-[220px] -rotate-[10deg] z-30" alt="book" />
          </div>
        </div>

        {/* O'NG  */}
        <div className="bg-[#EBF2FF] rounded-[30px] md:rounded-[45px] p-8 md:p-12 flex flex-col justify-center">
          <h3 className="text-[#56428E] text-2xl md:text-[34px] font-[1000] italic uppercase mb-8 md:mb-12 leading-tight">
            BUYURTMA BERISH UCHUN <br className="hidden md:block" /> FORMANI TO'LDIRING
          </h3>
          <form className="space-y-6 md:space-y-10">
            <input type="text" placeholder="Ism" className="w-full bg-transparent border-b-2 border-blue-200 py-3 md:py-4 outline-none font-bold italic text-base md:text-lg focus:border-[#56428E] transition-colors" />
            <input type="number" placeholder="Telefon" className="w-full bg-transparent border-b-2 border-blue-200 py-3 md:py-4 outline-none font-bold italic text-base md:text-lg focus:border-[#56428E] transition-colors" />
            
            <div className="flex items-start gap-3 md:gap-4">
              <input type="checkbox" id="agree" className="mt-1.5 w-5 h-5 accent-purple-600 cursor-pointer" />
              <label htmlFor="agree" className="text-gray-600 font-bold italic text-xs md:text-sm leading-tight cursor-pointer">
                Barcha yoshdagi shu tillarga qiziqadigan barchaga kurslarimiz
              </label>
            </div>

            <button type="submit" className="w-full md:w-max px-12 md:px-16 py-4 md:py-5 bg-gradient-to-r from-[#9C27B0] to-[#E91E63] text-white font-[1000] italic uppercase rounded-full shadow-xl hover:shadow-2xl transition-all active:scale-95">
              Buyurtma berish
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BooksSection;