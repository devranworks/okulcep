
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'TR' | 'EN';

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

export const translations: Translations = {
  sss: { TR: 'SSS', EN: 'FAQ' },
  heroBadge: { TR: 'Formu doldurun', EN: 'Fill out the form' },
  heroBadgeSuffix: { TR: 've hemen teklif alın.', EN: 'and get an offer now.' },
  heroTitle1: { TR: 'Okul yönetimini', EN: 'School management' },
  heroTitle2: { TR: 'kolaylaştıran', EN: 'simplified' },
  heroTitle3: { TR: 'çözüm;', EN: 'solution;' },
  socialProof: { TR: 'Birçok öğretmen ve okul idarecisi OkulCep tercih etti.', EN: 'Many teachers and school administrators preferred OkulCep.' },
  btnFeatures: { TR: 'Özellikleri Keşfet', EN: 'Discover Features' },
  btnGuide: { TR: 'Kullanım Rehberi', EN: 'User Guide' },
  formName: { TR: 'Ad Soyad', EN: 'Full Name' },
  formPhone: { TR: 'Numara', EN: 'Phone Number' },
  formEmail: { TR: 'E-posta', EN: 'Email' },
  formSchool: { TR: 'Okul Adı', EN: 'School Name' },
  formMessage: { TR: 'Mesaj', EN: 'Message' },
  formStudentCount: { TR: 'Öğrenci Sayısı', EN: 'Student Count' },
  formBtn: { TR: 'Teklif Al', EN: 'Get Offer' },
  formSuccess: { TR: 'Talebiniz Alındı!', EN: 'Inquiry Received!' },
  formSuccessSub: { TR: 'Danışmanlarımız en kısa sürede sizinle iletişime geçecekler.', EN: 'Our consultants will contact you as soon as possible.' },
  formReset: { TR: 'Yeni form gönder', EN: 'Send new form' },
  partnerLabel: { TR: 'OKUL ADI', EN: 'SCHOOL NAME' },
  chatWelcome: { TR: 'Merhaba! OkulCep hakkında merak ettiğiniz bir şey var mı?', EN: 'Hello! Is there anything you would like to know about OkulCep?' },
  chatPlaceholder: { TR: 'Sorunuzu buraya yazın...', EN: 'Type your question here...' },
  chatOnline: { TR: 'Çevrimiçi', EN: 'Online' },
  chatTooltip: { TR: 'Hemen Soru Sor!', EN: 'Ask a Question!' },
  chatAssistantTitle: { TR: 'OkulCep Asistan', EN: 'OkulCep Assistant' },
  
  // Footer Texts
  footerDesc: { TR: 'OkulCep, okul ve veli arasındaki iletişimi kolaylaştıran bir mobil uygulamadır. Veliler, çocuklarının eğitim süreçlerine dair tüm önemli bilgilere anında ulaşabilir.', EN: 'OkulCep is a mobile application that facilitates communication between school and parents. Parents can instantly access all important information about their children\'s education processes.' },
  footerTagline: { TR: 'Okul yönetiminde zamandan tasarruf edin.', EN: 'Save time in school management.' },
  footerPhone: { TR: 'Telefon', EN: 'Phone' },
  footerEmail: { TR: 'E-posta', EN: 'Email' },
  footerSocialMedia: { TR: 'Sosyal Medya', EN: 'Social Media' },
  footerMenuOkulCep: { TR: 'OkulCep', EN: 'OkulCep' },
  footerMenuQuick: { TR: 'Hızlı Menü', EN: 'Quick Menu' },
  footerMenuHome: { TR: 'Ana sayfa', EN: 'Home' },
  footerMenuAbout: { TR: 'Hakkında', EN: 'About' },
  footerMenuFeatures: { TR: 'Özellikler', EN: 'Features' },
  footerMenuContact: { TR: 'Bize Ulaşın', EN: 'Contact Us' },
  footerMenuContract: { TR: 'Sözleşme', EN: 'Contract' },
  footerMenuCorporate: { TR: 'Kurumsal', EN: 'Corporate' },
  
  // Features Section
  feat1Title: { TR: 'Duyurular & Bültenler', EN: 'Announcements & Bulletins' },
  feat1Desc: { TR: 'Duyuru ve bültenleri oluşturabilir, veli ve öğrencilere iletebilirsiniz.', EN: 'Create announcements and bulletins to send to parents and students.' },
  feat2Title: { TR: 'Etkinlikler', EN: 'Events' },
  feat2Desc: { TR: 'Yeni etkinlikler ekleyebilir, katılımcıları bilgilendirebilirsiniz.', EN: 'Add new events and keep participants informed.' },
  feat3Title: { TR: 'Mesajlar', EN: 'Messages' },
  feat3Desc: { TR: 'Veli ve öğretmenlere bireysel veya toplu mesaj gönderebilirsiniz.', EN: 'Send individual or group messages to parents and teachers.' },
  feat4Title: { TR: 'Video & Fotoğraf', EN: 'Video & Photo' },
  feat4Desc: { TR: 'Etkinliklere ait video ve fotoğrafları yükleyip paylaşabilirsiniz.', EN: 'Upload and share videos and photos from school events.' },
  feat5Title: { TR: 'Onay / İzin', EN: 'Approval / Permission' },
  feat5Desc: { TR: 'Veli onay formlarını oluşturabilir, izin süreçlerini yönetebilirsiniz.', EN: 'Create parent approval forms and manage permission processes.' },
  feat6Title: { TR: 'Anket', EN: 'Survey' },
  feat6Desc: { TR: 'Anketler hazırlayarak veli ve öğretmenlerden geri bildirim alabilirsiniz.', EN: 'Prepare surveys to get feedback from parents and teachers.' },
  feat7Title: { TR: 'Randevu', EN: 'Appointment' },
  feat7Desc: { TR: 'Veli ve öğretmen randevularını planlayabilir, takibini yapabilirsiniz.', EN: 'Plan and track parent-teacher appointments easily.' },
  feat8Title: { TR: 'Ödeme Takip', EN: 'Payment Tracking' },
  feat8Desc: { TR: 'Veli ödeme durumlarını görüntüleyebilir ve bildirim gönderebilirsiniz.', EN: 'View parent payment status and send reminders.' },

  // Why Section (Updated from site)
  whyTitle: { TR: 'Neden OkulCep?', EN: 'Why OkulCep?' },
  why1Title: { TR: 'Velilerle kesintisiz iletişim kurun', EN: 'Communicate seamlessly with parents' },
  why1Desc: { TR: 'OkulCep, anaokulu veli bilgilendirme uygulaması olarak, öğrencilerin bilgilerini kolayca ileten ve kaydeden bir yazılımdır.', EN: 'OkulCep is a software that easily transmits and records student information as a kindergarten parent information application.' },
  why2Title: { TR: 'Gizlilik', EN: 'Privacy' },
  why2Desc: { TR: 'OkulCep, öğrenci takibi ve öğretmen veli ilişkisini güçlendiren bir girişimdir.', EN: 'OkulCep is an initiative that strengthens student tracking and teacher-parent relationships.' },
  why3Title: { TR: 'Bildirim Alın!', EN: 'Get Notified!' },
  why3Desc: { TR: 'OkulCep, öğrenci takibi ve öğretmen veli ilişkisini güçlendiren bir girişimdir.', EN: 'OkulCep is an initiative that strengthens student tracking and teacher-parent relationships.' },
  why4Title: { TR: 'Ders programı, yemek takvimi ve dahası..', EN: 'Syllabus, meal calendar and more..' },
  why4Desc: { TR: '', EN: '' },
  why5Title: { TR: 'OkulCep ile idari işler artık daha kolay!', EN: 'Administrative tasks are now easier with OkulCep!' },
  why5Desc: { TR: 'OkulCep, anaokulu veli bilgilendirme uygulaması olarak, öğrencilerin bilgilerini kolayca ileten ve kaydeden bir yazılımdır.', EN: 'OkulCep is a software that easily transmits and records student information as a kindergarten parent information application.' }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('TR');

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
