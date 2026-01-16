
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const WhyOkulCep: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="w-full flex flex-col items-center justify-center py-[80px] px-[20px] overflow-hidden font-figtree relative bg-white">
      {/* Ghost Boxes - Left */}
      <div className="absolute left-0 top-[20%] hidden 2xl:flex flex-col gap-6 -translate-x-10">
        <span className="w-28 h-28 bg-[#8CD7D1]/20 rounded-[2rem] rotate-12 shadow-sm"></span>
        <span className="w-20 h-20 bg-[#FF9600]/10 rounded-[1.5rem] -rotate-12 translate-x-12"></span>
      </div>

      {/* Ghost Boxes - Right */}
      <div className="absolute right-0 bottom-[20%] hidden 2xl:flex flex-col gap-6 translate-x-10">
        <span className="w-24 h-24 bg-[#EF4444]/10 rounded-[2rem] -rotate-6 shadow-sm"></span>
        <span className="w-32 h-32 bg-[#A855F7]/10 rounded-[2.5rem] rotate-12 -translate-x-12"></span>
      </div>

      <div className="container mx-auto">
        <div className="text-center mb-[60px]">
          <h4 className="text-[32px] md:text-[42px] font-black text-black leading-tight">
            {t('whyTitle')}
          </h4>
        </div>

        <div className="grid grid-cols-12 gap-6 max-w-[1200px] mx-auto">
          
          {/* Item 1: Wide (7 columns) */}
          <div className="col-span-12 lg:col-span-7 bg-white rounded-[30px] border border-gray-100 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] overflow-hidden relative flex flex-col md:flex-row min-h-[300px] group hover:shadow-xl transition-all">
            <div className="p-8 md:p-12 relative z-20 w-full md:w-3/5 flex flex-col justify-center">
              <div className="text-[42px] text-[#105652] mb-6">
                <i className="ph-fill ph-chat-circle-text"></i>
              </div>
              <h5 className="text-[22px] font-bold text-black mb-3 leading-tight">{t('why1Title')}</h5>
              <span className="text-[15px] text-gray-500 leading-relaxed">{t('why1Desc')}</span>
            </div>
            <div className="hidden md:block absolute right-0 top-0 bottom-0 w-2/5 overflow-hidden">
               <img src="https://www.okulcep.com/theme/okulcep/images/why-item-bg-1.png" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
            </div>
          </div>

          {/* Item 2: Narrow (5 columns) */}
          <div className="col-span-12 lg:col-span-5 bg-white rounded-[30px] border border-gray-100 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] overflow-hidden relative min-h-[300px] group hover:shadow-xl transition-all">
            <div className="p-8 md:p-12 relative z-20 h-full flex flex-col justify-center">
              <div className="text-[42px] text-[#FF9600] mb-6">
                <i className="ph-fill ph-fingerprint"></i>
              </div>
              <h5 className="text-[22px] font-bold text-black mb-3 leading-tight">{t('why2Title')}</h5>
              <span className="text-[15px] text-gray-500 leading-relaxed">{t('why2Desc')}</span>
            </div>
            <img src="https://www.okulcep.com/theme/okulcep/images/why-item-bg-2.png" className="absolute right-0 top-0 w-48 h-48 opacity-60 object-contain group-hover:rotate-12 transition-transform duration-700" alt="" />
          </div>

          {/* Row 2: Three equal columns */}
          
          {/* Item 3 */}
          <div className="col-span-12 md:col-span-4 bg-white rounded-[30px] border border-gray-100 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] overflow-hidden relative min-h-[350px] group hover:shadow-xl transition-all">
            <div className="p-8 md:p-10 relative z-20 h-full flex flex-col justify-end">
              <div className="text-[42px] text-[#3B82F6] mb-6">
                <i className="ph-fill ph-bell-ringing"></i>
              </div>
              <h5 className="text-[22px] font-bold text-black mb-3 leading-tight">{t('why3Title')}</h5>
              <span className="text-[15px] text-gray-500 leading-relaxed">{t('why3Desc')}</span>
            </div>
            <img src="https://www.okulcep.com/theme/okulcep/images/why-item-bg-3.png" className="absolute left-0 top-0 w-full h-40 object-cover opacity-40 group-hover:-translate-y-2 transition-transform duration-500" alt="" />
          </div>

          {/* Item 4 */}
          <div className="col-span-12 md:col-span-4 bg-white rounded-[30px] border border-gray-100 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] overflow-hidden relative min-h-[350px] group hover:shadow-xl transition-all">
            <div className="p-8 md:p-10 relative z-20 h-full flex flex-col justify-end">
              <div className="text-[42px] text-[#A855F7] mb-6">
                <i className="ph-fill ph-table"></i>
              </div>
              <h5 className="text-[22px] font-bold text-black mb-3 leading-tight">{t('why4Title')}</h5>
              <span className="text-[15px] text-gray-500 leading-relaxed">Derslerinizi ve takvimlerinizi dilediğiniz gibi özelleştirin.</span>
            </div>
            <img src="https://www.okulcep.com/theme/okulcep/images/why-item-bg-4.png" className="absolute left-0 bottom-0 w-full h-1/2 object-cover opacity-20 group-hover:scale-105 transition-transform duration-500" alt="" />
          </div>

          {/* Item 5 */}
          <div className="col-span-12 md:col-span-4 bg-white rounded-[30px] border border-gray-100 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] overflow-hidden relative min-h-[350px] group hover:shadow-xl transition-all">
            <div className="p-8 md:p-10 relative z-20 h-full flex flex-col justify-end">
              <div className="text-[42px] text-[#EF4444] mb-6">
                <i className="ph-fill ph-devices"></i>
              </div>
              <h5 className="text-[22px] font-bold text-black mb-3 leading-tight">{t('why5Title')}</h5>
              <span className="text-[15px] text-gray-500 leading-relaxed">{t('why5Desc')}</span>
            </div>
            <div className="absolute right-[-10px] top-[-10px] w-40 opacity-40 group-hover:scale-110 transition-transform duration-500">
               <img src="https://www.okulcep.com/theme/okulcep/images/why-item-bg-5.png" className="w-full h-auto" alt="" />
            </div>
            <div className="absolute right-6 top-6 w-28 drop-shadow-xl group-hover:-translate-y-3 transition-transform duration-500">
               <img src="https://www.okulcep.com/theme/okulcep/images/why-item-img-5.png" className="w-full h-auto" alt="" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyOkulCep;
