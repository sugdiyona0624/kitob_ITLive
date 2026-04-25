
import book1 from '../../assets/Books 2.png';
import book2 from '../../assets/book1.png';
import book3 from '../../assets/book3.png';
import flag1 from '../../assets/flag1.png'; 
import flag2 from '../../assets/flag2.png';
import flag3 from '../../assets/flag3.png';
import flag4 from '../../assets/flag4.png';
import flag5 from '../../assets/flag5.png';
import flag6 from '../../assets/flag6.png';
import flag7 from '../../assets/flag7.png';
import flag8 from '../../assets/flag8.png';

const Languages = () => {
  const flags = [flag1, flag2, flag3, flag4, flag5, flag6, flag7, flag8];

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-16 flex flex-col lg:flex-row items-center gap-16">
        
        {/* chap matn+bayr*/}
        <div className="w-full lg:w-1/3 text-center lg:text-left">
          <h2 className="text-[#5D448B] text-5xl font-extrabold mb-2 italic">8ta tilda</h2>
          <p className="text-gray-500 text-xl font-medium mb-8">Ingliz tilini o'rganing</p>
          
          {/* Bayrq gridi */}
          <div className="grid grid-cols-4 gap-4 max-w-[260px] mx-auto lg:mx-0 mb-10">
            {flags.map((flag, index) => (
              <div key={index} className="w-12 h-12 rounded-full overflow-hidden shadow-sm hover:scale-110 transition-transform cursor-pointer border border-gray-100 flex items-center justify-center bg-white">
                <img src={flag} alt={`flag-${index}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          <button className="bg-gradient-to-r from-[#9C3FE4] to-[#D659B8] text-white px-12 py-4 rounded-full font-bold text-lg shadow-lg hover:opacity-90 transition-opacity">
            Buyurtma berish
          </button>
        </div>

        {/* o'ng  */}
        <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
          
         
          <div className="bg-[#E3EFFF] rounded-[40px] p-8 flex flex-col items-center shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="h-60 flex items-center">
                <img src={book1} alt="Book 1" className="h-52 object-contain drop-shadow-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mt-4">Children English</h3>
            <p className="text-[#3B82F6] font-bold text-xs tracking-[0.3em] mt-2 opacity-60">BOOK 1</p>
          </div>

        
          <div className="bg-[#FDE2D3] rounded-[40px] p-8 flex flex-col items-center shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="h-60 flex items-center">
                <img src={book2} alt="Book 2" className="h-52 object-contain drop-shadow-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mt-4">Children English</h3>
            <p className="text-[#F97316] font-bold text-xs tracking-[0.3em] mt-2 opacity-60">BOOK 2</p>
          </div>

       
          <div className="bg-[#F5E6FF] rounded-[40px] p-8 flex flex-col items-center shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="h-60 flex items-center">
                <img src={book3} alt="Book 3" className="h-52 object-contain drop-shadow-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mt-4">Children English</h3>
            <p className="text-[#A855F7] font-bold text-xs tracking-[0.3em] mt-2 opacity-60">BOOK 3</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Languages;