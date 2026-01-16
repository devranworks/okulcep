
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="w-full flex flex-col items-center justify-center py-[80px] px-[20px] overflow-hidden font-figtree bg-white">
      <div className="container mx-auto max-w-[1200px]">
        {/* Top Row: Logo & Description */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-16 gap-8">
          <div className="flex flex-col">
            <img 
              src="https://www.okulcep.com/theme/okulcep/images/logo.png" 
              alt="OkulCep Logo" 
              className="h-20 w-auto object-contain mb-2"
            />
            <span className="text-[10px] font-bold text-orange-500 tracking-wider ml-1 uppercase">VELİ BİLGİLENDİRME UYGULAMASI</span>
          </div>
          <div className="max-w-[450px] lg:text-right">
            <p className="text-[15px] leading-relaxed text-gray-700 font-medium">
              {t('footerDesc')}
            </p>
          </div>
        </div>

        {/* Middle Row: Tagline & Menus */}
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Left: Tagline & Contact */}
          <div className="col-span-12 lg:col-span-6 flex flex-col">
            <h2 className="text-[32px] md:text-[40px] font-bold text-black leading-[1.1] mb-12">
              Okul yönetiminde <span className="block font-black">zamandan tasarruf edin.</span>
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-500 group cursor-pointer">
                <span className="text-[14px] font-bold">{t('footerPhone')}</span>
                <i className="ph-fill ph-phone text-gray-400 group-hover:text-teal-600 transition-colors"></i>
                <a href="tel:+902164500453" className="text-[16px] font-bold text-black">+90 (216) 450 0 453</a>
              </div>
              <div className="flex items-center gap-3 text-gray-500 group cursor-pointer">
                <span className="text-[14px] font-bold">{t('footerEmail')}</span>
                <i className="ph-fill ph-envelope-simple text-gray-400 group-hover:text-teal-600 transition-colors"></i>
                <a href="mailto:bilgi@okulcep.com" className="text-[16px] font-bold text-black">bilgi@okulcep.com</a>
              </div>
            </div>
          </div>

          {/* Right: Menus */}
          <div className="col-span-12 lg:col-span-6 grid grid-cols-3 gap-4 border-l border-gray-100 pl-0 lg:pl-12">
            {/* Sosyal Medya */}
            <div className="flex flex-col items-end gap-4 text-right">
              <h6 className="text-[16px] font-bold text-[#105652] mb-2">{t('footerSocialMedia')}</h6>
              <ul className="space-y-2 text-[14px] text-gray-500 font-medium">
                <li><a href="https://www.instagram.com/okulcep/" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">Instagram</a></li>
                <li><a href="https://www.facebook.com/okulcep/" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">Facebook</a></li>
                <li><a href="https://tr.linkedin.com/company/okulcep" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">LinkedIN</a></li>
                <li><a href="https://www.youtube.com/@okulcep" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">Youtube</a></li>
              </ul>
            </div>

            {/* OkulCep */}
            <div className="flex flex-col items-end gap-4 text-right">
              <h6 className="text-[16px] font-bold text-[#105652] mb-2">{t('footerMenuOkulCep')}</h6>
              <ul className="space-y-2 text-[14px] text-gray-500 font-medium">
                <li><a href="#" className="hover:text-black transition-colors">{t('footerMenuContract')}</a></li>
                <li><a href="#" className="hover:text-black transition-colors">{t('footerMenuCorporate')}</a></li>
                <li><a href="https://www.okulcep.com/sikca-sorulan-sorular/" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">{t('sss')}</a></li>
              </ul>
            </div>

            {/* Hızlı Menü */}
            <div className="flex flex-col items-end gap-4 text-right">
              <h6 className="text-[16px] font-bold text-[#105652] mb-2">{t('footerMenuQuick')}</h6>
              <ul className="space-y-2 text-[14px] text-gray-500 font-medium">
                <li><a href="#" className="hover:text-black transition-colors">{t('footerMenuHome')}</a></li>
                <li><a href="#" className="hover:text-black transition-colors">{t('footerMenuAbout')}</a></li>
                <li><a href="#" className="hover:text-black transition-colors">{t('footerMenuFeatures')}</a></li>
                <li><a href="#" className="hover:text-black transition-colors">{t('footerMenuContact')}</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Row: App Stores */}
        <div className="flex flex-col sm:flex-row justify-end items-center gap-6 mt-16 border-t border-gray-50 pt-8">
          <a 
            href="https://play.google.com/store/apps/details?id=com.okulcep.anaokulu&hl=tr" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:scale-105 transition-transform duration-300"
          >
            <img 
              src="https://uzmanposta.com/assets/img/play-store.png" 
              alt="Google Play" 
              className="h-[48px] w-auto object-contain" 
            />
          </a>
          <a 
            href="https://apps.apple.com/tr/app/okul-cep/id1076103048" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:scale-105 transition-transform duration-300"
          >
            <img 
              src="https://cihanbuyukakkas.com/wp-content/uploads/2021/04/App-Store-hemen-indir-button-logo-icon-transparan-PNG-gorseli.png" 
              alt="App Store" 
              className="h-[48px] w-auto object-contain" 
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
