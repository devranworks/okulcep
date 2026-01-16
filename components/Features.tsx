
import React from 'react';
import { 
  FileText, 
  PartyPopper, 
  MessagesSquare, 
  Image, 
  ClipboardCheck, 
  Star, 
  School, 
  Coins 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Features: React.FC = () => {
  const { t } = useLanguage();

  const featureList = [
    { 
      id: 1, 
      title: t('feat1Title'), 
      desc: t('feat1Desc'), 
      icon: <FileText size={64} strokeWidth={1.5} />, 
      bgColor: 'bg-[#DAFAFA]', // Duyurular
      iconColor: 'text-[#004E4E]' 
    },
    { 
      id: 2, 
      title: t('feat2Title'), 
      desc: t('feat2Desc'), 
      icon: <PartyPopper size={64} strokeWidth={1.5} />, 
      bgColor: 'bg-[#E0FAE0]', // Etkinlikler
      iconColor: 'text-[#2D5A27]' 
    },
    { 
      id: 3, 
      title: t('feat3Title'), 
      desc: t('feat3Desc'), 
      icon: <MessagesSquare size={64} strokeWidth={1.5} />, 
      bgColor: 'bg-[#FAECE0]', // Mesajlar
      iconColor: 'text-[#7D6338]' 
    },
    { 
      id: 4, 
      title: t('feat4Title'), 
      desc: t('feat4Desc'), 
      icon: <Image size={64} strokeWidth={1.5} />, 
      bgColor: 'bg-[#FAE0E0]', // Video & Foto
      iconColor: 'text-[#572323]' 
    },
    { 
      id: 5, 
      title: t('feat5Title'), 
      desc: t('feat5Desc'), 
      icon: <ClipboardCheck size={64} strokeWidth={1.5} />, 
      bgColor: 'bg-[#FAFAE0]', // Onay / İzin
      iconColor: 'text-[#5E5B20]' 
    },
    { 
      id: 6, 
      title: t('feat6Title'), 
      desc: t('feat6Desc'), 
      icon: <Star size={64} strokeWidth={1.5} />, 
      bgColor: 'bg-[#DAFAEC]', // Anket
      iconColor: 'text-[#0F5236]' 
    },
    { 
      id: 7, 
      title: t('feat7Title'), 
      desc: t('feat7Desc'), 
      icon: <School size={64} strokeWidth={1.5} />, 
      bgColor: 'bg-[#E0DAFA]', // Randevu
      iconColor: 'text-[#393568]' 
    },
    { 
      id: 8, 
      title: t('feat8Title'), 
      desc: t('feat8Desc'), 
      icon: <Coins size={64} strokeWidth={1.5} />, 
      bgColor: 'bg-[#FAE0FA]', // Ödeme Takip
      iconColor: 'text-[#592359]' 
    },
  ];

  return (
    <section id="features" className="py-24 bg-white relative z-10 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureList.map((feature) => (
            <div 
              key={feature.id}
              className={`${feature.bgColor} p-10 rounded-[2.5rem] flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] group`}
            >
              {/* Icon Container */}
              <div className={`${feature.iconColor} mb-8 transition-transform duration-500 group-hover:scale-110`}>
                {feature.icon}
              </div>
              
              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-golos leading-tight">
                {feature.title}
              </h3>
              <p className="text-[16px] text-gray-500 leading-relaxed font-medium">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
