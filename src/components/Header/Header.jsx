import React, { useState, useEffect } from 'react'

// Helper component for navigation links
const NavLink = ({ href, children, className = "" }) => (
  <a
    href={href}
    className={`font-kanit text-lg md:text-xl text-white hover:text-[#ffcd84] transition-colors duration-300 ${className}`}
  >
    {children}
  </a>
)

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Load Tailwind CSS from CDN (from your working project)
  useEffect(() => {
    const scriptId = 'tailwind-cdn-script'
    if (document.getElementById(scriptId)) return
    const script = document.createElement('script')
    script.id = scriptId
    script.src = 'https://cdn.tailwindcss.com'
    document.head.appendChild(script)
  }, [])

  // URLs for assets from your working project
  const backgroundUrl2 = 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-07-31/EufuTGcN3v.png'
  const backgroundUrl3 = 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-07-31/E7mouu3Xqu.png'
  const presentsLogoUrl = 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-07-31/DSfCrNjTJ4.png'
  const backgroundUrl4 = 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-07-31/0G9W93nodD.png'
  const backgroundUrl5 = 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-07-31/3S7faOAiaa.png'

  return (
    <>
      {/* Main container - Fixed to viewport height with no extra space */}
      <div className="main-container bg-[#0a0602] h-screen w-full overflow-hidden relative text-white">

        {/* Background Image Layers - Exact from working project */}
        <div className="absolute inset-0 w-full h-full bg-cover bg-center z-1" style={{ backgroundImage: `url(${backgroundUrl2})` }} />
        <div className="absolute inset-0 w-full h-full bg-cover bg-center z-2" style={{ backgroundImage: `url(${backgroundUrl3})` }} />
        <div className="absolute bottom-0 left-0 w-full h-3/4 bg-cover bg-no-repeat bg-bottom z-3" style={{ backgroundImage: `url(${backgroundUrl4})` }} />
        <div className="absolute bottom-0 right-0 w-full h-3/4 bg-cover bg-no-repeat bg-bottom opacity-15 z-4" style={{ backgroundImage: `url(${backgroundUrl5})` }} />

        {/* Content Wrapper */}
        <div className="relative z-10 flex flex-col h-full">

          {/* Header Section - Centered Navigation Only */}
          <header className="w-full p-4 md:p-6 bg-cover bg-no-repeat mix-blend-color-dodge flex-shrink-0">
            <div className="max-w-screen-2xl mx-auto flex justify-center items-center">
              {/* Desktop Navigation - Centered - FIXED LINKS */}
              <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
                <NavLink href="#header" className="text-[#ffcd84]">Home</NavLink>
                <NavLink href="#about">About</NavLink>
                <NavLink href="#timeline">Timeline</NavLink>
                <NavLink href="#prizepool">Prize Pool</NavLink>
                <NavLink href="#sponsors">Sponsors</NavLink>
                <NavLink href="#pastevents">Past Events</NavLink>
              </nav>
              
              {/* Mobile Menu Button - Positioned to the right */}
              <div className="md:hidden absolute right-4">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
                  </svg>
                </button>
              </div>
            </div>
          </header>

          {/* Mobile Navigation Menu - FIXED LINKS */}
          {isMenuOpen && (
            <div className="md:hidden bg-[rgba(10,6,2,0.95)] p-6 absolute top-[72px] left-0 w-full z-50">
              <nav className="flex flex-col items-center space-y-6">
                <NavLink href="#header" className="text-[#ffcd84] text-xl">Home</NavLink>
                <NavLink href="#about" className="text-xl">About</NavLink>
                <NavLink href="#timeline" className="text-xl">Timeline</NavLink>
                <NavLink href="#prizepool" className="text-xl">Prize Pool</NavLink>
                <NavLink href="#sponsors" className="text-xl">Sponsors</NavLink>
                <NavLink href="#pastevents" className="text-xl">Past Events</NavLink>
              </nav>
            </div>
          )}

          {/* Main Content Area - Takes remaining space */}
          <main className="flex-grow flex flex-col items-center justify-center text-center p-4 overflow-hidden">
            
            {/* Centered content wrapper */}
            <div className="w-full flex-grow flex flex-col items-center justify-center">
              <img src={presentsLogoUrl} alt="Presents" className="w-28 md:w-36 lg:w-40 mb-1 md:mb-2" />
              <p className="font-kanit text-2xl md:text-3xl lg:text-4xl font-extralight text-white tracking-tighter mb-4 md:mb-8">presents</p>

              {/* Campus Quest Logo - Replaced text with image */}
              <div className="relative w-full flex flex-col items-center justify-center">
                {/* Sherlock Holmes image positioned behind the logo */}
                <img src="/sh.png" alt="Sherlock Holmes" className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-auto opacity-20 z-0" />

                {/* Campus Quest Logo - Exact from Footer */}
                <div className="relative z-20">
                  <img 
                    src="/CAMPUS-QUEST.png" 
                    alt="Campus Quest Logo" 
                    className="w-full max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl h-auto"
                    style={{ 
                      filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5))',
                      textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Registration Section - Bottom of the screen */}
            <div className="w-full flex flex-col items-center justify-center pt-8 pb-12 flex-shrink-0">
              <button className="w-52 h-16 flex items-center justify-center bg-[rgba(0,0,0,0.18)] rounded-full border border-[#ffe2b7] shadow-[0_0_26px_0_rgba(171,122,54,0.79)] hover:bg-black/30 transition-all duration-300 group">
                <span className="font-kanit text-2xl font-semibold text-[#ffcd84] tracking-widest group-hover:scale-105 transition-transform">REGISTER</span>
              </button>
              <p className="font-kanit font-light text-white/80 mt-4 text-sm md:text-base px-4">
                *this event is exclusive for 1<sup>st</sup> year students only
              </p>
            </div>
          </main>
        </div>
      </div>
    </>
  )
}

export default Header
