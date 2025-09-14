import React from 'react'

const Footer = () => {
  return (
    <div>
      <div className="logo bg-pink-300 text-white px-4 py-1 flex flex-col items-center">
                        <h1 className='text-pink-600 font-bold px-3.5 '><span className='text-pink-500 font-bold text-lg'>&lt;</span>
                            Password Manager
                            <span className='text-pink-500 font-bold text-lg'>/&gt;</span>
                        </h1>
                            <div className='text-pink-600 font-bold flex justify-center items-center'> Created with <img className='w-7 mx-2 fill-pink-500' src="icons/heart.png" alt="" /> by Hasini Kamarapu </div>
    
                    </div>
    </div>
  )
}

export default Footer
