import React from 'react'
import { FaPlay } from "react-icons/fa";

const Healing = () => {
  return (
    <section className='max-w-[1600px] m-auto mb-4'>
      <div className='w-[95%] m-auto'>
        <h1 className="font-[Raleway] text-[#EC7979] lg:text-black  text-3xl sm:text-4xl lg:text-6xl font-semibold lg:mt-30 text-center">Healing Starts From Within</h1>
        <p className="font-[Raleway] text-base sm:text-xl lg:font-semibold mt-4 text-center">Watch how Assana blends science and care to restore balance through the gut</p>

        <div className='bg-[#f5f5f5] h-60 sm:h-70 md:h-90 lg:h-120 w-full mt-10 rounded-4xl flex justify-center items-center'>
          <FaPlay className='text-4xl text-[#7a7a7a]' />
        </div>
        </div>
    </section>
  )
}

export default Healing