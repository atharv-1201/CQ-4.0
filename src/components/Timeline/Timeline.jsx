import React from "react";

const Timeline = () => {
  return (
    <div className="w-full bg-black flex items-center justify-center p-4 py-8">
      {/* Desktop View - Exact replica with reduced padding */}
      <div className="hidden lg:block w-full">
        <div className="w-full flex flex-col items-center justify-center bg-cover bg-center relative overflow-hidden py-16" 
             style={{ backgroundImage: "url('/background_Timeline.png')" }}>
          
          {/* Decorative gold side scrollers using image */}
          <img 
            src="/scroller.png" 
            alt="side scroller" 
            className="absolute left-0 top-0 h-full w-10 object-cover z-20 select-none pointer-events-none" 
          />
          <img 
            src="/scroller.png" 
            alt="side scroller" 
            className="absolute right-0 top-0 h-full w-10 object-cover z-20 select-none pointer-events-none scale-x-[-1]" 
          />
          
          {/* Decorative gold corners */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 text-yellow-600 text-3xl select-none">⎾</div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 text-yellow-600 text-3xl select-none">⏋</div>

          {/* Title */}
          <h1
            className="text-6xl drop-shadow-lg tracking-widest mb-8"
            style={{ 
              fontFamily: "'Sherlock', serif",
              color: '#D4AF37',
              textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 10px rgba(212, 175, 55, 0.5)'
            }}
          >
            Timeline
          </h1>

          {/* Board */}
          <div 
            className="relative w-[1000px] h-[450px] flex items-center justify-center mx-auto" 
            style={{ 
              border: '19px solid', 
              borderRadius: '100px', 
              borderImage: 'linear-gradient(135deg, #785338 0%, #FFD67D 50%, #593D00 100%) 1', 
              boxShadow: 'inset 0 0 20px rgba(0,0,0,0.2)' 
            }}
          >
            {/* Main box image */}
            <img
              src="/box_main.png"
              alt="main box"
              className="absolute w-full h-full object-cover rounded-xl shadow-2xl"
              style={{ zIndex: 1 }}
            />
            
            {/* Blurred gradient overlay */}
            <div
              className="absolute w-full h-full rounded-xl"
              style={{
                background: "linear-gradient(135deg, #785338 0%, #FFD67D 50%, #593D00 100%)",
                opacity: 0.7,
                filter: "blur(12px)",
                zIndex: 2,
              }}
            />
            
            {/* Corner Screws */}
            <img src="/screws.png" alt="corner screw 1" className="absolute left-3 top-3 w-10 h-10 z-10" style={{ mixBlendMode: 'multiply', filter: 'brightness(1.2) contrast(1.1)' }} />
            <img src="/screws.png" alt="corner screw 2" className="absolute right-3 top-3 w-10 h-10 z-10" style={{ mixBlendMode: 'multiply', filter: 'brightness(1.2) contrast(1.1)' }} />
            <img src="/screws.png" alt="corner screw 3" className="absolute left-3 bottom-3 w-10 h-10 z-10" style={{ mixBlendMode: 'multiply', filter: 'brightness(1.2) contrast(1.1)' }} />
            <img src="/screws.png" alt="corner screw 4" className="absolute right-3 bottom-3 w-10 h-10 z-10" style={{ mixBlendMode: 'multiply', filter: 'brightness(1.2) contrast(1.1)' }} />
            
            {/* Red lines connecting pins */}
            <svg className="absolute left-0 top-0 w-full h-full pointer-events-none z-40" fill="none">
              <path d="M 160 48 Q 280 116 380 200" stroke="#E30808" strokeWidth="6" fill="none" />
              <path d="M 380 200 Q 480 125 560 10" stroke="#E30808" strokeWidth="6" fill="none" />
              <path d="M 560 10 Q 680 105 800 120" stroke="#E30808" strokeWidth="6" fill="none" />
            </svg>
            
            {/* Polaroids */}
            <div className="absolute left-[80px] top-[40px] rotate-[5deg] z-10">
              <img src="/polaroid.png" alt="polaroid 1" className="w-[160px] h-[170px] blur-[0.5px] object-cover overflow-hidden" style={{ border: 'none', outline: 'none' }} />
              <img src="/circle.png" alt="circle overlay" className="absolute top-[-50px] left-[5px] w-[130px] h-[280px] z-20" />
              <img src="/pins.png" alt="pin 1" className="absolute top-[-16px] left-1/2 transform -translate-x-1/2 w-8 h-8 z-50" />
            </div>
            
            <img src="/polaroid.png" alt="polaroid 2" className="absolute left-[300px] top-[190px] w-[160px] h-[170px] rotate-[0deg] z-10 blur-[0.5px] object-cover overflow-hidden" style={{ border: 'none', outline: 'none' }} />
            <img src="/pins.png" alt="pin 2" className="absolute left-[380px] top-[180px] w-8 h-8 z-50" />
            
            <img src="/polaroid.png" alt="polaroid 3" className="absolute left-[480px] top-[10px] w-[160px] h-[170px] rotate-[0deg] z-10 blur-[0.5px] object-cover overflow-hidden" style={{ border: 'none', outline: 'none' }} />
            <img src="/pins.png" alt="pin 3" className="absolute left-[560px] top-[0px] w-8 h-8 z-50" />
            
            <img src="/polaroid.png" alt="polaroid 4" className="absolute left-[720px] top-[120px] w-[160px] h-[170px] rotate-[8deg] z-10 blur-[0.5px] object-cover overflow-hidden" style={{ border: 'none', outline: 'none' }} />
            <img src="/pins.png" alt="pin 4" className="absolute left-[800px] top-[110px] w-8 h-8 z-50" />
            
            {/* 221B badge */}
            <img
              src="/corner_badge.png"
              alt="corner badge"
              style={{
                position: 'absolute',
                width: '120px',
                height: '62px',
                top: '10px',
                right: '10px',
                transform: 'rotate(15deg)',
                mixBlendMode: 'multiply',
                zIndex: 15,
                pointerEvents: 'none',
                opacity: 0.9,
              }}
            />
          </div>
        </div>
      </div>

      {/* Mobile View - Reduced padding */}
      <div className="lg:hidden w-full bg-cover bg-center flex flex-col items-center justify-center p-4 py-8" style={{ backgroundImage: "url('/background_Timeline.png')" }}>
        <h1 className="text-4xl mb-6 text-center" style={{ fontFamily: "'Sherlock', serif", color: '#D4AF37', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
          Timeline
        </h1>
        <div className="text-center text-golden font-kanit">
          <p className="mb-4">📅 <strong>Registration Opens:</strong> Jan 15, 2025</p>
          <p className="mb-4">🔍 <strong>Round 1:</strong> Feb 1, 2025</p>
          <p className="mb-4">🕵️ <strong>Round 2:</strong> Feb 8, 2025</p>
          <p className="mb-4">🏆 <strong>Finals & Results:</strong> Feb 15, 2025</p>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
