import React, { useState } from 'react'; 
import book1 from '../../assets/Books 2.png';
import book2 from '../../assets/book1.png';
import book3 from '../../assets/book3.png';

const Header = () => {
  const [books, setBooks] = useState([book1, book2, book3]);

  const nextSlide = () => {
    setBooks((prev) => {
      const newArray = [...prev];
      const last = newArray.pop();
      newArray.unshift(last);
      return newArray;
    });
  };

  const prevSlide = () => {
    setBooks((prev) => {
      const newArray = [...prev];
      const first = newArray.shift();
      newArray.push(first);
      return newArray;
    });
  };

  return (
    <>
      <section className="w-full pb-10">
        <div className="max-w-[1440px] mx-auto px-4 md:px-16">
          <div className="bg-[#5D448B] rounded-[40px] p-10 md:p-16 flex flex-col md:flex-row items-center relative overflow-hidden min-h-[500px]">
            
            {/* Chaaaapp*/}
            <div className="flex-1 text-white z-10">
              <h1 className="text-3xl md:text-5xl font-bold leading-[1.1] uppercase tracking-wide">
                ANGELFACES TO'PLAMINI <br />
                <span className="text-[#FFB169] text-5xl md:text-7xl">10%</span> CHEGIRMA BILAN <br />
                SOTIB OLING.
              </h1>
              <p className="mt-8 text-gray-200 text-lg md:text-xl max-w-md leading-relaxed opacity-90">
                Ingliz, Rus, Xitoy, Fransuz, Kares, Ispan, O'zbek va Arab tillarini tez va oson o'rganing!
              </p>
              <button className="mt-10 bg-[#CDE4F3] text-[#2D4A85] px-12 py-4 rounded-full font-extrabold text-lg hover:scale-105 transition-transform shadow-xl">
                Buyurtma berish
              </button>
              <div className="mt-14 flex items-center gap-4 bg-white/10 border border-white/20 p-4 rounded-2xl w-fit">
                <span className="text-3xl">🚚</span>
                <p className="text-[13px] text-gray-100 leading-snug">
                  Buyurtmangiz 48 soatda <br /> yetib bormasa tekinga olasiz.
                </p>
              </div>
            </div>

            {/* o'ng */}
            <div className="flex-1 relative mt-20 md:mt-0 flex justify-center items-center">
              <div className="absolute w-[450px] h-[200px] border border-white/20 rounded-[100%] rotate-[8deg]"></div>

              <div className="relative flex items-center justify-center">
                <img 
                  src={books[0]} 
                  alt="Book" 
                  className="w-32 md:w-44 h-auto -rotate-12 translate-x-10 drop-shadow-2xl z-10 opacity-90 transition-all duration-500" 
                />
                <img 
                  src={books[1]} 
                  alt="Book" 
                  className="w-40 md:w-60 h-auto z-20 scale-110 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] mx-[-30px] transition-all duration-500" 
                />
                <img 
                  src={books[2]} 
                  alt="Book" 
                  className="w-32 md:w-44 h-auto rotate-12 -translate-x-10 drop-shadow-2xl z-10 opacity-90 transition-all duration-500" 
                />
              </div>

              {/* 10% qutichas */}
              <div className="absolute top-[-40px] right-[15%] bg-white p-4 px-6 rounded-2xl rotate-[10deg] shadow-2xl text-center z-30">
                <p className="text-[#5D448B] font-black text-3xl leading-none">10%</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Chegirma</p>
              </div>

              {/*onClick */}
              <div className="absolute bottom-[-50px] flex gap-5">
                <button onClick={prevSlide} className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-xl hover:text-[#5D448B] hover:scale-110 transition-all">
                  <span className="text-2xl font-bold">←</span>
                </button>
                <button onClick={nextSlide} className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-xl hover:text-[#5D448B] hover:scale-110 transition-all">
                  <span className="text-2xl font-bold">→</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Header;