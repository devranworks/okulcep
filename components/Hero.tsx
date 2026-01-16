
import React from 'react';
import LeadForm from './LeadForm';
import { Phone, Hexagon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full overflow-hidden pt-0 pb-20 lg:pt-0 lg:pb-32 min-h-[85vh] flex items-center">
      
      {/* Hand with Phone Left */}
      <div className="hidden 2xl:block absolute left-[20px] top-[12%] z-0 animate-float-left pointer-events-none">
         <img 
            src="https://i.hizliresim.com/4rhkyxi.png" 
            alt="Hand Left" 
            className="w-[620px] h-auto object-contain drop-shadow-[0_45px_60px_rgba(0,0,0,0.18)] opacity-95"
         />
      </div>

      {/* Hand with Phone Right */}
      <div className="hidden 2xl:block absolute right-[20px] top-[12%] z-0 animate-float-right pointer-events-none">
         <img 
            src="https://i.hizliresim.com/b4t1tq3.png" 
            alt="Hand Right" 
            className="w-[620px] h-auto object-contain drop-shadow-[0_45px_60px_rgba(0,0,0,0.18)] opacity-95"
         />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
          
          {/* Left Content Area */}
          <div className="w-full lg:w-[50%] flex flex-col items-center text-center">
            
            {/* Updated Hero Badge based on JSON */}
            <div className="inline-flex items-center justify-center w-auto lg:w-[289px] h-[34px] bg-[#C4E9E9]/50 rounded-[12px] mb-10 px-3 overflow-hidden">
              <p className="text-[#004E4E] text-[16px] tracking-[-0.03em] font-golos leading-none whitespace-nowrap">
                <span className="font-bold">{t('heroBadge')}</span>
                <span className="font-medium"> {t('heroBadgeSuffix')}</span>
              </p>
            </div>
            
            <div className="flex flex-col items-center mb-10">
              <h1 className="text-4xl md:text-6xl lg:text-[60px] font-semibold text-[#333333] leading-[1.1] font-golos">
                <span className="block mb-1">{t('heroTitle1')}</span>
                <span className="flex flex-nowrap items-center justify-center gap-x-2 md:gap-x-4 whitespace-nowrap">
                  {t('heroTitle2')}
                  <span className="relative inline-flex items-center justify-center h-[45px] w-[80px] md:h-[75px] md:w-[135px] transform -translate-y-1">
                     <div className="absolute inset-0 bg-[#8CD7D1]/30 rounded-full blur-2xl scale-125"></div>
                     <img 
                       src="https://i.hizliresim.com/s3l9096.png" 
                       alt="OkulCep App Visual" 
                       className="relative z-10 w-full h-full object-contain"
                     />
                  </span>
                  {t('heroTitle3')}
                </span>
              </h1>
              <span className="font-story text-[#FF9600] text-7xl md:text-[120px] leading-[1] block mt-4 -rotate-2 transform hover:scale-105 transition-transform cursor-default">
                OkulCep
              </span>
            </div>

            <div className="bg-white/50 backdrop-blur-md border border-white/80 rounded-full py-2.5 px-6 flex items-center gap-4 mb-12 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)]">
               <div className="flex -space-x-3">
                  <img src="https://i.pravatar.cc/100?img=1" className="w-11 h-11 rounded-full border-2 border-white object-cover shadow-sm" alt="User" />
                  <img src="https://i.pravatar.cc/100?img=5" className="w-11 h-11 rounded-full border-2 border-white object-cover shadow-sm" alt="User" />
                  <img src="https://i.pravatar.cc/100?img=12" className="w-11 h-11 rounded-full border-2 border-white object-cover shadow-sm" alt="User" />
                  <div className="w-11 h-11 rounded-full bg-[#FF9600] border-2 border-white flex items-center justify-center text-white text-[11px] font-bold shadow-inner">+99</div>
               </div>
               <p className="text-sm text-gray-500 font-medium">{t('socialProof')}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto">
              <button 
                onClick={scrollToFeatures}
                className="group w-full sm:w-[203px] h-[50px] bg-[#2F2F2F] text-white rounded-full font-golos font-medium text-[16px] tracking-tight hover:bg-black transition-all flex items-center justify-center gap-2 shadow-2xl hover:-translate-y-1 active:scale-95"
              >
                <div className="relative flex items-center justify-center">
                  <Hexagon size={18} fill="#82DFDF" stroke="#82DFDF" className="group-hover:scale-110 transition-transform" />
                  <span className="absolute text-[10px] font-black text-[#2F2F2F] leading-none mb-[1px]">!</span>
                </div>
                <span>{t('btnFeatures')}</span>
              </button>
              
              <a 
                href="https://www.okulcep.com/kullanim-rehberi" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full sm:w-[203px] h-[50px] bg-white border border-[#D6D6D6] text-[#2F2F2F] rounded-full font-golos font-medium text-[16px] tracking-tight hover:bg-gray-50 transition-all flex items-center justify-center gap-2 shadow-sm hover:-translate-y-1 active:scale-95"
              >
                <Phone size={16} className="text-[#2F2F2F]" />
                <span>{t('btnGuide')}</span>
              </a>
            </div>
          </div>

          {/* Right Area: Form */}
          <div className="w-full lg:w-[400px] relative">
             {/* Upper Turquoise Arrow */}
             <div className="hidden lg:block absolute -left-[155px] top-[-60px] pointer-events-none z-20">
                <img 
                  src="https://i.hizliresim.com/f4u2pho.png" 
                  alt="Decor Arrow Turquoise" 
                  className="w-[160px] h-auto object-contain animate-float-subtle"
                />
             </div>
             
             {/* Lower Orange Arrow */}
             <div className="hidden lg:block absolute -left-[90px] bottom-[160px] pointer-events-none z-20">
                <img 
                  src="https://i.hizliresim.com/elpsuu2.png" 
                  alt="Decor Arrow Orange" 
                  className="w-[85px] h-auto object-contain animate-float-subtle"
                  style={{ animationDelay: '1s' }}
                />
             </div>
             
             <LeadForm />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-left {
          0%, 100% { transform: translateY(0) rotate(-1deg); }
          50% { transform: translateY(-25px) rotate(1deg); }
        }
        @keyframes float-right {
          0%, 100% { transform: translateY(0) rotate(1deg); }
          50% { transform: translateY(-25px) rotate(-1deg); }
        }
        @keyframes float-subtle {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-10px) scale(1.02); }
        }
        .animate-float-left { animation: float-left 9s ease-in-out infinite; }
        .animate-float-right { animation: float-right 9s ease-in-out infinite; }
        .animate-float-subtle { animation: float-subtle 4s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default Hero;
