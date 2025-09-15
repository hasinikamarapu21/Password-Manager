import React from 'react'

const Footer = () => {
  return (
    <div>
      <div className="logo bg-pink-300 text-white px-4 py-4 flex flex-col md:flex-row md:justify-between items-center text-center md:text-left">
        <h1 className="text-pink-600 font-bold px-3.5 mb-2 md:mb-0 text-lg md:text-xl lg:text-2xl">
          <span className="text-pink-500 font-bold text-lg md:text-xl">&lt;</span>
          Password Manager
          <span className="text-pink-500 font-bold text-lg md:text-xl">/&gt;</span>
        </h1>

        <div className="text-pink-600 font-bold flex items-center text-sm md:text-base">
          Created with
          <img className="w-5 md:w-6 lg:w-7 mx-2" src="icons/heart.png" alt="heart" />
          by Hasini Kamarapu
        </div>
      </div>
    </div>
  )
}

export default Footer
