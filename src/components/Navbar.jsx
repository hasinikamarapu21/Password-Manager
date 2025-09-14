import React from 'react'

const Navbar = () => {
    return (
        <div>
            <nav>
                <ul>
                    <div className="logo bg-pink-300 text-white p-3 px-32 flex justify-between">
                        <h1 className='text-pink-600 font-bold '><span className='text-pink-500 font-bold text-lg'>&lt;</span>
                            Password Manager
                            <span className='text-pink-500 font-bold text-lg'>/&gt;</span>
                        </h1>
                        <div className='px-36'>

                            <button className='px-2 py-1 hover:cursor-pointer bg-pink-700 rounded-full flex items-center gap-1.5 text-white font-semibold'>
                               <img src="/icons/github.svg" alt="" />
                                GitHub</button>
                        </div>
                    </div>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar
