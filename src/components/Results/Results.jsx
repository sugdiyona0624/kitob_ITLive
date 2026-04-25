import React, { useState } from 'react';
import userImg from '../../assets/user.png';

const Results = () => {
  const [activeBtn, setActiveBtn] = useState('right');

  const reviews = [
    { id: 1, name: "Abduyaminov Akmal", book: "Children English book 1" },
    { id: 2, name: "Abduyaminov Akmal", book: "Children English book 1" },
    { id: 3, name: "Abduyaminov Akmal", book: "Children English book 1" },
  ];

  return (
    <section className="w-full py-10 md:py-20 bg-white">
      <div className="max-w-[1240px] mx-auto px-6">
       
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <h2 className="text-[#56428E] text-[30px] md:text-[40px] font-[1000] italic uppercase text-center md:text-left">
            NATIJALAR
          </h2>
          
          <div className="flex gap-4">
            {/* CHAP TUG */}
            <button 
              onClick={() => setActiveBtn('left')}
              className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-300 shadow-md ${
                activeBtn === 'left' 
                ? 'bg-gradient-to-r from-[#BC3CD3] to-[#8C3FE4] text-white' 
                : 'border-2 border-purple-100 text-purple-400 bg-white'
              }`}
            >
              ❮
            </button>
            
            {/* O'NG TUGM */}
            <button 
              onClick={() => setActiveBtn('right')}
              className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-300 shadow-md ${
                activeBtn === 'right' 
                ? 'bg-gradient-to-r from-[#BC3CD3] to-[#8C3FE4] text-white' 
                : 'border-2 border-purple-100 text-purple-400 bg-white'
              }`}
            >
              ❯
            </button>
          </div>
        </div>

        {/* KARTOCHKALA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((item) => (
            <div key={item.id} className="bg-[#F8F7FF] rounded-[30px] md:rounded-[40px] p-6 md:p-8 relative min-h-[240px] md:min-h-[260px]">
              <div className="flex items-center gap-4 mb-4">
                <img src={userImg} alt="user" className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover border-2 border-white shadow-sm" />
                <div>
                  <h4 className="font-bold text-gray-800 text-sm md:text-base">{item.name}</h4>
                  <p className="text-purple-500 font-bold text-xs md:text-sm italic">{item.book}</p>
                </div>
              </div>
              <p className="text-gray-500 italic font-semibold text-sm md:text-base leading-snug">
                Barcha yoshdaki shu tillarga qiziqadigan barchaga kurslarimiz foydali bo'ladi
              </p>
              
              <span className="absolute bottom-4 left-6 text-5xl md:text-6xl text-purple-200 opacity-30 pointer-events-none font-serif">
                "
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;