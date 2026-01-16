
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Partners: React.FC = () => {
  const { t } = useLanguage();
  
  const partners = [
    { logo: "https://www.okulcep.com/media/posts/500x500/referanslar-1256973635.png", name: "Helen Doron" },
    { logo: "https://www.okulcep.com/media/posts/500x500/referanslar-286114406.png", name: "Biltes Koleji" },
    { logo: "https://www.okulcep.com/media/posts/500x500/referanslar-1411664338.png", name: "Florya Amerikan Anaokulu" },
    { logo: "https://www.okulcep.com/media/posts/500x500/referanslar-2115536210.png", name: "Yaşam Paylaşım" },
    { logo: "https://www.okulcep.com/media/posts/500x500/referanslar-1977793598.png", name: "Ataşehir Belediyesi" },
    { logo: "https://www.okulcep.com/media/posts/500x500/referanslar-1143026912.png", name: "Küçükşeyler Anaokulu" },
    { logo: "https://www.okulcep.com/media/posts/500x500/referanslar-656270515.png", name: "Uğur Okulları" },
    { logo: "https://www.okulcep.com/media/posts/500x500/referanslar-2133540059.png", name: "Balkanlar Koleji" },
    { logo: "https://www.okulcep.com/media/posts/500x500/referanslar-1296941371.png", name: "BISI Summer Camp" }
  ];

  return (
    <div className="py-12 bg-transparent border-y border-gray-50 overflow-hidden relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center items-start gap-8 md:gap-14 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          {partners.map((partner, i) => (
            <div key={i} className="flex flex-col items-center group cursor-default transition-all duration-300 hover:scale-105 hover:opacity-100 max-w-[120px] text-center">
               <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl mb-3 flex items-center justify-center p-2 shadow-sm border border-gray-50 group-hover:border-[#8CD7D1]/30 group-hover:shadow-md transition-all">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="max-w-full max-h-full object-contain"
                  />
               </div>
               <span className="text-[9px] font-bold text-gray-400 group-hover:text-[#105652] tracking-wider uppercase transition-colors leading-tight">
                 {partner.name}
               </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partners;
