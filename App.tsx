
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import WhyOkulCep from './components/WhyOkulCep';
import Partners from './components/Partners';
import ChatAssistant from './components/ChatAssistant';
import MouseMoveBackground from './components/MouseMoveBackground';
import Footer from './components/Footer';
import { LanguageProvider } from './context/LanguageContext';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#FDFDFD]">
        {/* Dynamic Interactive Background */}
        <MouseMoveBackground />

        <Header />
        
        <main className="flex-grow">
          <Hero />
          <Partners />
          <Features />
          <WhyOkulCep />
        </main>
        
        <ChatAssistant />

        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;
