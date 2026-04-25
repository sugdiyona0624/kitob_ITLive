
import pen from '../../assets/pen.png'; 

const AboutProduct = () => {
  return (
    <section className="w-full py-16 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-16 relative">
        
        {/* kok rang onga oxirgacha borgan */}
        <div className="bg-[#F9F7FF] rounded-[40px] md:rounded-r-none p-8 md:p-12 flex flex-col md:flex-row items-center gap-12 mb-16 relative md:mr-[-50vw] md:pr-[50vw]">
          
          {/* Chap tarf ruchka */}
          <div className="flex-1 relative flex justify-center items-center">
            <div className="absolute w-[280px] h-[280px] md:w-[380px] md:h-[380px] bg-[#EBB29A] rounded-full opacity-60"></div>
            
            <img 
              src={pen} 
              alt="Ovoz chiqaruvchi ruchka" 
              className="relative z-10 w-full max-w-[350px] drop-shadow-2xl" 
            />

            {/* Video tugmasi */}
            <div className="absolute left-[-10px] md:left-0 top-1/2 -translate-y-1/2 z-20">
              <button className="bg-[#6C539C] text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-xl hover:bg-[#5D448B] transition-all whitespace-nowrap italic font-bold">
                <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center not-italic">▶️</span>
                Videosini ko'rish
              </button>
            </div>
          </div>

          {/* O'ngtarafMalumotlar */}
          <div className="flex-1 z-10">
            <h2 className="text-[#5D448B] text-3xl md:text-5xl font-black leading-tight uppercase mb-8 italic">
              OVOZ CHIYARUVCHI <br /> RUCHKA
            </h2>

            <ul className="space-y-4 mb-10 text-[#5D448B]">
              <li className="flex items-center gap-3 font-semibold text-lg italic">
                <span className="text-[#9C3FE4] text-2xl">☆</span> Sifatli 3D audio orqali
              </li>
              <li className="flex items-center gap-3 font-semibold text-lg italic">
                <span className="text-[#9C3FE4] text-2xl">☆</span> Hech qanday grammatik qoidalarsiz
              </li>
              <li className="flex items-center gap-3 font-semibold text-lg italic">
                <span className="text-[#9C3FE4] text-2xl">☆</span> So'z yodlashlarsiz
              </li>
              <li className="flex items-center gap-3 font-semibold text-lg italic">
                <span className="text-[#9C3FE4] text-2xl">☆</span> Istalgan joyda va istalgan vaqtda
              </li>
            </ul>

            <button className="bg-gradient-to-r from-[#9C3FE4] to-[#D659B8] text-white px-12 py-4 rounded-full font-bold text-lg shadow-lg hover:opacity-90">
              Buyurtma berish
            </button>
          </div>
        </div>

        {/* pastki quti*/}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
          <div className="bg-gradient-to-br from-[#FF9D42] to-[#FF5C5C] p-8 rounded-[30px] text-white relative overflow-hidden h-[180px] flex flex-col justify-end shadow-lg">
             <p className="font-bold text-lg leading-snug relative z-10 italic">1. Saytda Buyurtma <br /> qoldiring</p>
             <div className="absolute top-4 left-4 text-3xl opacity-30">✎</div>
          </div>

      
          <div className="bg-gradient-to-br from-[#6284D4] to-[#2D5CC3] p-8 rounded-[30px] text-white relative overflow-hidden h-[180px] flex flex-col justify-end shadow-lg">
             <p className="font-bold text-lg leading-snug relative z-10 italic">2. Biz siz bilan <br /> bog'lanamiz</p>
             <div className="absolute top-4 left-4 text-3xl opacity-30">📞</div>
          </div>
       
          <div className="bg-gradient-to-br from-[#C455D1] to-[#9C3FE4] p-8 rounded-[30px] text-white relative overflow-hidden h-[180px] flex flex-col justify-end shadow-lg">
             <p className="font-bold text-lg leading-snug relative z-10 italic">3. Manzilingizga 48 soat ichida <br /> yetkazib beramiz</p>
             <div className="absolute top-4 left-4 text-3xl opacity-30">🚚</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutProduct;