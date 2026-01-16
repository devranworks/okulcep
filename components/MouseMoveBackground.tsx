
import React, { useEffect, useRef } from 'react';

const MouseMoveBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Calculate offset from -1 to 1
      const xOffset = (clientX / innerWidth - 0.5) * 2;
      const yOffset = (clientY / innerHeight - 0.5) * 2;
      
      containerRef.current.style.setProperty('--mouse-x', xOffset.toString());
      containerRef.current.style.setProperty('--mouse-y', yOffset.toString());
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 -z-20 overflow-hidden pointer-events-none transition-transform duration-700 ease-out"
      style={{
        '--mouse-x': '0',
        '--mouse-y': '0',
      } as React.CSSProperties}
    >
      {/* Dynamic Blurred Blobs */}
      <div 
        className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] bg-[#8CD7D1]/15 rounded-full blur-[120px]"
        style={{
          transform: `translate(calc(var(--mouse-x) * 40px), calc(var(--mouse-y) * 40px))`
        }}
      />
      <div 
        className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-[#FF9600]/10 rounded-full blur-[120px]"
        style={{
          transform: `translate(calc(var(--mouse-x) * -60px), calc(var(--mouse-y) * -60px))`
        }}
      />
      <div 
        className="absolute top-[20%] right-[15%] w-[30%] h-[30%] bg-[#C4E9E9]/20 rounded-full blur-[100px]"
        style={{
          transform: `translate(calc(var(--mouse-x) * 20px), calc(var(--mouse-y) * -30px))`
        }}
      />

      {/* Small Decorative Floating Elements */}
      <div 
        className="absolute top-[15%] left-[10%] w-4 h-4 border-2 border-[#8CD7D1]/20 rounded-full"
        style={{
          transform: `translate(calc(var(--mouse-x) * 80px), calc(var(--mouse-y) * 80px)) rotate(calc(var(--mouse-x) * 45deg))`
        }}
      />
      <div 
        className="absolute bottom-[20%] left-[20%] w-6 h-6 border-2 border-[#FF9600]/20 rotate-45"
        style={{
          transform: `translate(calc(var(--mouse-x) * -100px), calc(var(--mouse-y) * 50px))`
        }}
      />
      <div 
        className="absolute top-[40%] right-[5%] w-3 h-3 bg-[#8CD7D1]/10 rounded-full"
        style={{
          transform: `translate(calc(var(--mouse-x) * 120px), calc(var(--mouse-y) * -80px))`
        }}
      />
    </div>
  );
};

export default MouseMoveBackground;
