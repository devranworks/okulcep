
import React, { useState } from 'react';
import { Phone, CheckCircle2 } from 'lucide-react';
import { FormData } from '../types';
import { useLanguage } from '../context/LanguageContext';

const LeadForm: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    schoolName: '',
    message: '',
    studentCount: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct the email body for bilgi@okulcep.com
    const subject = encodeURIComponent(`OkulCep Teklif Talebi - ${formData.schoolName}`);
    const body = encodeURIComponent(
      `Ad Soyad: ${formData.name}\n` +
      `Telefon: ${formData.phone}\n` +
      `E-posta: ${formData.email}\n` +
      `Okul Adı: ${formData.schoolName}\n` +
      `Öğrenci Sayısı: ${formData.studentCount}\n\n` +
      `Mesaj:\n${formData.message}`
    );
    
    // Trigger the email client
    window.location.href = `mailto:bilgi@okulcep.com?subject=${subject}&body=${body}`;
    
    console.log('Form data processed and directed to bilgi@okulcep.com');
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="bg-white p-12 rounded-[2.5rem] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.12)] border border-gray-100 flex flex-col items-center justify-center text-center animate-fade-in min-h-[580px]">
        <div className="w-20 h-20 bg-[#184E4E] rounded-full flex items-center justify-center mb-6 shadow-xl">
           <CheckCircle2 size={40} className="text-white" />
        </div>
        <h3 className="text-3xl font-bold text-gray-800 mb-3 font-golos">{t('formSuccess')}</h3>
        <p className="text-gray-500 max-w-xs font-golos">{t('formSuccessSub')}</p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="mt-10 px-8 h-[54px] bg-gray-100 text-gray-700 rounded-full font-bold hover:bg-gray-200 transition-all font-golos"
        >
          {t('formReset')}
        </button>
      </div>
    );
  }

  const inputBaseClasses = "w-full h-[54px] px-6 bg-[#F8F9FA] border border-[#E2E2E2] rounded-[16px] focus:outline-none focus:ring-2 focus:ring-[#8CD7D1]/30 focus:bg-white focus:border-[#8CD7D1] transition-all placeholder-[#A4A4A4] font-golos font-medium text-[15px] text-[#333333]";

  return (
    <div className="bg-white/80 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.12)] border border-white/60 relative overflow-hidden group">
      {/* Subtle decorative background gradient inside frame */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#8CD7D1]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#8CD7D1]/20 transition-colors duration-700"></div>
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold text-[#105652] font-golos mb-2">{t('formBtn')}</h3>
        <div className="w-12 h-1 bg-[#FF9600] rounded-full mx-auto"></div>
      </div>

      <form 
        onSubmit={handleSubmit} 
        className="flex flex-col gap-[16px] w-full relative z-10"
      >
        <input
          required
          type="text"
          name="name"
          placeholder={t('formName')}
          value={formData.name}
          onChange={handleChange}
          className={inputBaseClasses}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
          <input
            required
            type="tel"
            name="phone"
            placeholder={t('formPhone')}
            value={formData.phone}
            onChange={handleChange}
            className={inputBaseClasses}
          />

          <input
            required
            type="email"
            name="email"
            placeholder={t('formEmail')}
            value={formData.email}
            onChange={handleChange}
            className={inputBaseClasses}
          />
        </div>

        <input
          required
          type="text"
          name="schoolName"
          placeholder={t('formSchool')}
          value={formData.schoolName}
          onChange={handleChange}
          className={inputBaseClasses}
        />

        <div className="relative">
          <select
            required
            name="studentCount"
            value={formData.studentCount}
            onChange={handleChange}
            className={`${inputBaseClasses} appearance-none cursor-pointer pr-10`}
          >
            <option value="" disabled hidden>{t('formStudentCount')}</option>
            <option value="0-100">0 - 100</option>
            <option value="101-500">101 - 500</option>
            <option value="501-1000">501 - 1000</option>
            <option value="1000+">1000+</option>
          </select>
          <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#A4A4A4]">
            <svg width="10" height="7" viewBox="0 0 10 7" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 7L0.669873 0.25L9.33013 0.25L5 7Z" fill="currentColor"/>
            </svg>
          </div>
        </div>

        <textarea
          name="message"
          placeholder={t('formMessage')}
          rows={3}
          value={formData.message}
          onChange={handleChange}
          className={`${inputBaseClasses} h-[100px] py-4 resize-none no-scrollbar`}
        />
        
        <button 
          type="submit"
          style={{
            boxShadow: '0px 15px 40px rgba(140, 215, 209, 0.4)',
            borderColor: '#072626'
          }}
          className="w-full h-[58px] mt-2 bg-[#184E4E] border-2 text-white rounded-[16px] font-golos font-bold text-[17px] hover:bg-[#0c3131] transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
        >
          <Phone size={18} className="text-[#82DFDF]" />
          <span>{t('formBtn')}</span>
        </button>
      </form>
    </div>
  );
};

export default LeadForm;
