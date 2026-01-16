
import React, { useState } from 'react';
import { Instagram, Linkedin, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isLangOpen, setIsLangOpen] = useState(false);

  return (
    <header className="container mx-auto px-6 py-6 flex items-center justify-between relative z-50">
      {/* Social Icons */}
      <div className="hidden md:flex items-center gap-4 text-[#8CD7D1]">
        <a 
          href="https://www.instagram.com/okulcep/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hover:text-teal-600 transition-colors"
        >
          <div className="p-2 rounded-full hover:bg-[#8CD7D1]/10 transition-all">
            <Instagram size={20} />
          </div>
        </a>
        <a 
          href="https://tr.linkedin.com/company/okulcep" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hover:text-teal-600 transition-colors"
        >
          <div className="p-2 rounded-full hover:bg-[#8CD7D1]/10 transition-all">
            <Linkedin size={20} />
          </div>
        </a>
      </div>

      {/* Logo Section */}
      <div className="flex flex-col items-center">
        <a href="https://www.okulcep.com" className="flex flex-col items-center hover:opacity-90 transition-opacity">
          <img 
            src="https://i.hizliresim.com/q2yrkqo.png" 
            alt="OkulCep Logo" 
            className="h-20 md:h-28 w-auto object-contain"
          />
        </a>
      </div>

      {/* Right Side Nav */}
      <div className="flex items-center gap-6">
        {/* Language Switcher */}
        <div className="relative">
          <button 
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="flex items-center gap-1 px-4 py-2 rounded-full border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all min-w-[70px] justify-between"
          >
            {language} <ChevronDown size={14} className={`transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isLangOpen && (
            <div className="absolute top-full mt-2 right-0 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 min-w-[100px] overflow-hidden animate-fade-in">
              <button 
                onClick={() => { setLanguage('TR'); setIsLangOpen(false); }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${language === 'TR' ? 'text-[#105652] font-bold' : 'text-gray-600'}`}
              >
                TR - Türkçe
              </button>
              <button 
                onClick={() => { setLanguage('EN'); setIsLangOpen(false); }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${language === 'EN' ? 'text-[#105652] font-bold' : 'text-gray-600'}`}
              >
                EN - English
              </button>
            </div>
          )}
        </div>
        
        <a 
          href="https://www.okulcep.com/sikca-sorulan-sorular/" 
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold text-gray-800 hover:text-orange-500 transition-colors"
        >
          {t('sss')}
        </a>
      </div>
    </header>
  );
};

export default Header;
