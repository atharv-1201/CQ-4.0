import React, { useEffect } from 'react'

const About = () => {
  // Load Sherlock Press font from Google Fonts (same as original)
  useEffect(() => {
    const link = document.createElement("link")
    link.href = "https://fonts.googleapis.com/css2?family=Sherlock+Press&display=swap"
    link.rel = "stylesheet"
    document.head.appendChild(link)
    return () => {
      if (document.head.contains(link)) {
        document.head.removeChild(link)
      }
    }
  }, [])

  return (
    <div
      className="bg-cover bg-center text-white min-h-screen flex flex-col items-center px-6 py-16 relative"
      style={{ backgroundImage: "url('/bg.png')" }}
    >
      {/* Border overlay - Exact from original */}
      <img
        src="/border.png"
        alt="Decorative Border"
        className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10"
      />
      
      {/* Content Container - Exact from original */}
      <div className="mt-20 max-w-2xl text-center relative z-20">
        {/* Title - Exact styling from original */}
        <h1
          className="text-6xl text-[#D2B66D] font-bold mb-8"
          style={{ fontFamily: "'Sherlock Press', serif" }}
        >
          <span className="text-[80px]">A</span>bout
        </h1>

        {/* First Paragraph - Exact from original */}
        <p
          className="text-lg leading-relaxed"
          style={{ fontFamily: "'Kanit', sans-serif" }}
        >
          Gear up for an exhilarating intellectual adventure with{" "}
          <span className="italic text-[#D2B66D] font-semibold">Campus Quest 4.0.</span> <br />
          If you're someone who enjoys the thrill of{" "}
          <span className="text-yellow-400 font-semibold">solving mysteries</span> through code and
          cracking <span className="text-yellow-400 font-semibold">mind-bending puzzles</span>, this
          event is crafted just for <span className="font-bold">YOU</span>.
        </p>

        {/* Second Paragraph - Exact from original */}
        <p
          className="text-lg leading-relaxed mt-6"
          style={{ fontFamily: "'Kanit', sans-serif" }}
        >
          Campus Quest 4.0 offers an exciting platform for college students to put their programming and
          problem-solving skills to the test in a competitive and dynamic setting. Through a series of engaging
          coding challenges, you'll be tasked with applying core programming concepts, thinking creatively,
          and of course solving puzzles just like Sherlock Holmes.
        </p>

        {/* Scroll Indicator - Exact from original */}
        <p
          className="mt-10 text-yellow-400 font-medium animate-bounce"
          style={{ fontFamily: "'Sherlock Press', serif" }}
        >
          ▼ Scroll to know more ▼
        </p>
      </div>
    </div>
  )
}

export default About
