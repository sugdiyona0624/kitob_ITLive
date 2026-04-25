
import fbIcon from '../../assets/facebook.png';
import instIcon from '../../assets/instagram.png';
import tgIcon from '../../assets/telegram.png';
import ytIcon from '../../assets/youtube.png';

const Footer = () => {
  return (
    <footer className="w-full py-12 bg-[#F9F8FF] border-t border-gray-100">
      <div className="max-w-[1240px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* CHAP*/}
        <nav className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          <a href="#" className="text-[#333] font-semibold text-[17px] hover:text-purple-600 transition-colors">
            Главная
          </a>
          
          <div className="relative group cursor-pointer flex items-center gap-1 text-[#333] font-semibold text-[17px] hover:text-purple-600 transition-colors">
            Проекты
            <span className="text-[10px] group-hover:rotate-180 transition-transform duration-300">▼</span>
          </div>

          <div className="relative group cursor-pointer flex items-center gap-1 text-[#333] font-semibold text-[17px] hover:text-purple-600 transition-colors">
            Сервисы
            <span className="text-[10px] group-hover:rotate-180 transition-transform duration-300">▼</span>
          </div>

          <a href="#" className="text-[#333] font-semibold text-[17px] hover:text-purple-600 transition-colors">
            Контакты
          </a>
        </nav>

        {/* {/* O'NG/} */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <span className="text-[#333] font-bold text-sm uppercase tracking-wider">
            Мы в соцсетях:
          </span>
          
          <div className="flex items-center gap-5">
            <a href="#" className="hover:scale-110 transition-transform">
              <img src={fbIcon} alt="facebook" className="w-6 h-6 object-contain" />
            </a>

            <a href="#" className="hover:scale-110 transition-transform">
              <img src={instIcon} alt="instagram" className="w-6 h-6 object-contain" />
            </a>

            <a href="#" className="hover:scale-110 transition-transform">
              <img src={tgIcon} alt="telegram" className="w-6 h-6 object-contain" />
            </a>

            <a href="#" className="hover:scale-110 transition-transform">
              <img src={ytIcon} alt="youtube" className="w-6 h-6 object-contain" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;