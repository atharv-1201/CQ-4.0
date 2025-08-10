import React, { useState, useEffect } from 'react';

const SponsorsPage = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Load fonts - Exact from original
    useEffect(() => {
        const link1 = document.createElement("link");
        link1.href = "https://fonts.googleapis.com/css2?family=Unifraktur+Maguntia&family=Simonetta:wght@400;700&display=swap";
        link1.rel = "stylesheet";
        document.head.appendChild(link1);
        
        return () => {
            if (document.head.contains(link1)) {
                document.head.removeChild(link1);
            }
        };
    }, []);

    if (isMobile) {
        return (
            <div className="min-h-screen relative overflow-hidden">
                {/* Mobile Background - Exact from original */}
                <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/mobile-background.png')" }}
                />

                {/* Mobile Content Container - Exact from original */}
                <div className="relative z-10 flex flex-col min-h-screen">
                    {/* Curved "Sponsors" Text - Exact SVG from original */}
                    <div className="flex-1 flex items-center justify-center pt-16">
                        <svg width="300" height="150" viewBox="0 0 300 150" className="text-center">
                            <defs>
                                <path id="arc" d="M 50, 75 A 25, 25 0 0, 1 250, 75" />
                                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#FFE3AF" />
                                    <stop offset="100%" stopColor="#957B4A" />
                                </linearGradient>
                            </defs>
                            <text 
                                fontSize="32" 
                                fontFamily="'Sherlock Press', serif"
                                fill="url(#goldGradient)" 
                                letterSpacing="2px"
                                textAnchor="middle"
                            >
                                <textPath href="#arc" startOffset="50%">
                                    Sponsors
                                </textPath>
                            </text>
                        </svg>
                    </div>

                    {/* Mobile Newspaper Background - Exact from original */}
                    <div className="flex-1 relative">
                        <img 
                            src="/mobile-newspaper.png" 
                            alt="Mobile Newspaper" 
                            className="w-full h-full object-cover"
                        />
                        
                        {/* Sponsor Cards - Scattered Layout - Exact from original */}
                        <div className="absolute inset-0 flex flex-col justify-center items-center space-y-6 p-6">
                            {/* Apple Logo Card - Exact positioning from original */}
                            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-lg transform -rotate-3">
                                <img 
                                    src="/apple-logo.png" 
                                    alt="Sponsor 1" 
                                    className="w-16 h-16 object-contain"
                                />
                                <p className="text-center text-sm mt-2 font-simonetta text-gray-800">
                                    Sponsor 1
                                </p>
                            </div>

                            {/* Placeholder Cards - Exact from original */}
                            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-lg transform rotate-2">
                                <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                                    <span className="text-gray-500 text-xs font-simonetta">Logo</span>
                                </div>
                                <p className="text-center text-sm mt-2 font-simonetta text-gray-800">
                                    Sponsor 2
                                </p>
                            </div>

                            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-lg transform -rotate-1">
                                <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                                    <span className="text-gray-500 text-xs font-simonetta">Logo</span>
                                </div>
                                <p className="text-center text-sm mt-2 font-simonetta text-gray-800">
                                    Sponsor 3
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Bottom Border - Exact from original */}
                    <div className="relative h-20">
                        <img 
                            src="/mobile-border.png" 
                            alt="Mobile Border" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        );
    }

    // Desktop Layout - Exact from original
    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Desktop Background - Exact from original */}
            <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/backgroundimg.png')" }}
            />

            {/* Left Border - Exact from original */}
            <div className="absolute left-0 top-0 h-full z-20">
                <img 
                    src="/Left Border.png" 
                    alt="Left Border" 
                    className="h-full w-auto object-cover"
                />
            </div>

            {/* Right Border - Exact from original */}
            <div className="absolute right-0 top-0 h-full z-20">
                <img 
                    src="/Right Border.png" 
                    alt="Right Border" 
                    className="h-full w-auto object-cover"
                />
            </div>

            {/* Desktop Content - Exact from original */}
            <div className="relative z-10 flex flex-col min-h-screen px-16">
                {/* Desktop "Sponsors" Title - Exact from original */}
                <div className="flex-1 flex items-center justify-center">
                    <h1 
                        className="text-8xl font-bold text-center"
                        style={{
                            fontFamily: "'Sherlock Press', serif",
                            background: 'linear-gradient(135deg, #FFE3AF 0%, #957B4A 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            letterSpacing: '4px',
                            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                        }}
                    >
                        Sponsors
                    </h1>
                </div>

                {/* Desktop Newspaper Section - Exact from original */}
                <div className="flex-1 relative">
                    <img 
                        src="/Newspaper-bg.png" 
                        alt="Newspaper Background" 
                        className="w-full h-full object-cover"
                    />
                    
                    {/* Newspaper Header - Exact from original */}
                    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-center">
                        <h2 
                            className="text-4xl mb-2"
                            style={{
                                fontFamily: "'Unifraktur Maguntia', serif",
                                color: '#D4AF37',
                            }}
                        >
                            The Campus Quest Gazette
                        </h2>
                        
                    </div>

                    {/* Desktop Sponsor Cards - 3 Card Layout - Exact from original */}
                    <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 flex space-x-12">
                        {/* Card 1 - Apple */}
                        <div className="bg-black/80 backdrop-blur-sm rounded-lg p-6 w-48 h-32 flex flex-col items-center justify-center shadow-xl">
                            <img 
                                src="/apple-logo.png" 
                                alt="Apple" 
                                className="w-12 h-12 object-contain mb-2"
                            />
                            <p 
                                className="text-white text-center font-simonetta text-lg"
                            >
                                Apple
                            </p>
                        </div>

                        {/* Card 2 - Placeholder */}
                        <div className="bg-black/80 backdrop-blur-sm rounded-lg p-6 w-48 h-32 flex flex-col items-center justify-center shadow-xl">
                            <div className="w-12 h-12 bg-gray-500 rounded flex items-center justify-center mb-2">
                                <span className="text-white text-xs font-simonetta">Logo</span>
                            </div>
                            <p 
                                className="text-white text-center font-simonetta text-lg"
                            >
                                Sponsor 2
                            </p>
                        </div>

                        {/* Card 3 - Placeholder */}
                        <div className="bg-black/80 backdrop-blur-sm rounded-lg p-6 w-48 h-32 flex flex-col items-center justify-center shadow-xl">
                            <div className="w-12 h-12 bg-gray-500 rounded flex items-center justify-center mb-2">
                                <span className="text-white text-xs font-simonetta">Logo</span>
                            </div>
                            <p 
                                className="text-white text-center font-simonetta text-lg"
                            >
                                Sponsor 3
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SponsorsPage;
