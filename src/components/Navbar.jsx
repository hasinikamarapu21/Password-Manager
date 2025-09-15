import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className="bg-pink-300 text-white px-6 py-3">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
          <h1 className="text-pink-600 font-bold text-lg md:text-xl lg:text-2xl mb-3 md:mb-0">
            <span className="text-pink-500 font-bold">&lt;</span>
            Password Manager
            <span className="text-pink-500 font-bold">/&gt;</span>
          </h1>
          
          <button className="px-3 py-1 bg-pink-700 rounded-full flex items-center gap-2 text-white font-semibold hover:bg-pink-800 transition">
            <img src="/icons/github.svg" alt="GitHub" className="w-5 h-5" />
            GitHub
          </button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
