import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); 

  return (
    <nav className="w-full bg-white relative">
      <div className="max-w-[1440px] mx-auto px-4 md:px-16 py-6 flex items-center justify-between">
        
        {/* Chapp taraf */}
        <div className="hidden md:flex items-center gap-10 text-gray-700 font-medium text-[15px]">
          <a href="#" className="hover:text-purple-600 transition">Главная</a>
          <div className="flex items-center gap-1 cursor-pointer group">
            Проекты <span className="text-[10px] group-hover:rotate-180 transition-transform">▼</span>
          </div>
          <div className="flex items-center gap-1 cursor-pointer group">
            Сервисы <span className="text-[10px] group-hover:rotate-180 transition-transform">▼</span>
          </div>
          <a href="#" className="hover:text-purple-600 transition">Контакты</a>
        </div>

        
        <div className="md:hidden flex items-center" onClick={() => setIsOpen(!isOpen)}>
          <button className="text-2xl text-purple-600">
            {isOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* O'ng tarafffff*/}
        <div className="flex items-center gap-4 md:gap-6">
          <div className="flex items-center gap-1 text-[13px] md:text-[15px] font-medium cursor-pointer">
            Uzb <span>▼</span>
          </div>
          <button className="border-2 border-purple-200 text-purple-600 px-4 md:px-8 py-2 md:py-2.5 rounded-full text-[12px] md:text-sm font-bold hover:bg-purple-50 transition-all">
            Biz bilan bog'lanish
          </button>
        </div>
      </div>

      {/* Mobil 3chiziqni bosgandaaaa */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white border-t transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="flex flex-col p-6 gap-4 text-gray-700 font-medium">
          <a href="#" className="hover:text-purple-600">Главная</a>
          <a href="#" className="hover:text-purple-600">Проекты</a>
          <a href="#" className="hover:text-purple-600">Сервисы</a>
          <a href="#" className="hover:text-purple-600">Контакты</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;