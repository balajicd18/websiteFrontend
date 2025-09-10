import React, { useEffect, useState } from 'react'
import humanBody from '../assets/images/humanBody.png'
import cross1 from '../assets/images/cross1.png'
import cross2 from '../assets/images/cross2.png'
import cross3 from '../assets/images/cross3.png'
import { IoIosArrowDroprightCircle } from "react-icons/io";
import axios from 'axios'

const Banner = () => {

  const [bannerComponentData, setBannerComponentData] = useState([]);
  
      useEffect(()=>{
          axios.get('http://localhost:4000/api/bannerComponent/dataGet')
          .then((response) => {
              setBannerComponentData(response.data.data);
  
          })
          .catch((error) => {
          console.error("Error:", error);
          });
  
      },[])

  return (
    <section className='bg-transparent' id='banner'>
      <div className='max-w-[1600px] m-auto w-[95%]'>
        {/* Heading */}
        <h1 className='text-center mt-25 text-base sm:text-2xl font-semibold font-[Raleway] text-black lg:text-[#EC7979] w-[90%] sm:w-[70%] lg:w-[100%] m-auto '>
          {bannerComponentData?.upperContent}
        </h1>

        <h1 className='text-6xl sm:text-9xl lg:text-[210px] text-[#EC7979] lg:text-black font-semibold text-center font-[Raleway] leading-none relative right-3 sm:right-5 lg:right-7 top-8 lg:top-20'>
           {bannerComponentData?.bannerCenterHead}
        </h1>

        {/* Make it grid always; 1 col on mobile, 3 cols on lg */}     
        <div className='grid grid-cols-1 lg:grid-cols-3'>

          {/* Left Column */}
          <div className='order-2 lg:order-1'>
             <div className="flex justify-center items-center group mt-5 lg:hidden">
              <button className="bg-[#EC7979] text-sm sm:text-lg p-3 rounded-4xl pr-0 sm:pr-3 px-8 sm:px-12 group-hover:pr-8 font-semibold group-hover:text-white transition-all duration-300 ease-in-out group-hover:bg-[#F05A5A] flex items-center">
                Book a discreet Consultation
                <IoIosArrowDroprightCircle
                  className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-in-out text-3xl sm:text-4xl ml-3"
                />
              </button>
            </div>
            <h1 className='font-[Raleway] text-base sm:text-xl text-center lg:text-end w-[100%] m-auto lg:w-[95%] mt-6 lg:mt-20'>
              {bannerComponentData?.bannerleftParaHighlightBefore}<span className='bg-[#EC7979] p-1'>{bannerComponentData?.bannerleftParaHighlight}</span>{bannerComponentData?.bannerleftParaHighlightAfter}
            </h1>

            <h1 className='lg:hidden font-[Raleway] text-base sm:text-xl text-center m-auto w-[100%] sm:w-[85%] mt-6 lg:mt-13'>
              <span className='font-semibold'>{bannerComponentData?.bannerrightParaHighlight}</span>{bannerComponentData?.bannerrightPara} 
            </h1>

            {/* Cross 1 */}
            <div className="flex relative items-center gap-4 group cursor-pointer overflow-hidden p-4 bg-[]">
              <div className="relative bg-[] h-30 w-30 rotate-[-30deg] rounded-2xl overflow-hidden transition-all duration-500 ease-in-out transform group-hover:rotate-[0deg] group-hover:-translate-y-8 group-hover:scale-75 z-30">
                <img src={bannerComponentData?.bannerleftImg1} alt="cross1" className="w-full h-full object-cover" />
              </div>
              <div className="border border-[#EC7979] overflow-y-auto rounded-2xl  py-3 transition-all duration-500 ease-in-out group-hover:bg-[#EC7979] w-60 absolute left-27 top-3 z-20">
                <h1 className="text-lg font-semibold text-black text-center px-3">{bannerComponentData?.bannerleftImg1Head}</h1>
                <p className="text-white px-3 overflow-y-auto text-center opacity-0 break-words max-h-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:max-h-20">
                 {bannerComponentData?.bannerleftImg1Para}
                </p>
              </div>
            </div>

            {/* Cross 2 */}
            <div className="flex relative justify-end items-center gap-4 group cursor-pointer overflow-hidden p-4 bg-[#] mt-5 lg:mt-0">
              <div className="relative right-49 bg-[] h-30 w-30 rotate-[-30deg] rounded-2xl overflow-hidden transition-all duration-500 ease-in-out transform group-hover:rotate-[0deg] group-hover:-translate-y-8 group-hover:scale-75 z-30">
                <img src={bannerComponentData?.bannerleftImg2} alt="cross1" className="w-full h-full object-cover" />
              </div>
              <div className="border border-[#EC7979] overflow-y-auto rounded-2xl  py-3 transition-all duration-500 ease-in-out group-hover:bg-[#EC7979] w-60 absolute right-0 top-3 z-20">
                <h1 className="text-lg font-semibold text-black text-center px-3">{bannerComponentData?.bannerleftImg2Head}</h1>
                <p className="text-white px-3 overflow-y-auto text-center opacity-0 break-words max-h-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:max-h-20">
                 {bannerComponentData?.bannerleftImg2Para}
                </p>
              </div>
            </div>

            {/* Cross 3 */}
            <div className="flex relative items-center gap-4 group cursor-pointer overflow-hidden p-4 bg-[#] mt-5 lg:mt-0">
              <div className="relative bg-[] h-30 w-30 rotate-[-30deg] rounded-2xl overflow-hidden transition-all duration-500 ease-in-out transform group-hover:rotate-[0deg] group-hover:-translate-y-8 group-hover:scale-75 z-30">
                <img src={bannerComponentData?.bannerleftImg3} alt="cross1" className="w-full h-full object-cover" />
              </div>
              <div className="border border-[#EC7979] overflow-y-auto rounded-2xl  py-3 transition-all duration-500 ease-in-out group-hover:bg-[#EC7979] w-60 absolute left-27 top-3 z-20">
                <h1 className="text-lg font-semibold text-black text-center px-3">{bannerComponentData?.bannerleftImg3Head}</h1>
                <p className="text-white px-3 overflow-y-auto text-center opacity-0 break-words max-h-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:max-h-20">
                 {bannerComponentData?.bannerleftImg3Para}
                </p>
              </div>
            </div>

            {/* Cross 4 */}
            <div className="flex relative justify-end items-center gap-4 group cursor-pointer overflow-hidden p-4 bg-[#] mt-5 lg:mt-0">
              <div className="relative right-49 bg-[] h-30 w-30 rotate-[-30deg] rounded-2xl overflow-hidden transition-all duration-500 ease-in-out transform group-hover:rotate-[0deg] group-hover:-translate-y-8 group-hover:scale-75 z-30">
                <img src={bannerComponentData?.bannerleftImg4} alt="cross1" className="w-full h-full object-cover" />
              </div>
              <div className="border border-[#EC7979] overflow-y-auto rounded-2xl  py-3 transition-all duration-500 ease-in-out group-hover:bg-[#EC7979] w-60 absolute right-0 top-3 z-20">
                <h1 className="text-lg font-semibold text-black text-center px-3">{bannerComponentData?.bannerleftImg4Head}</h1>
                <p className="text-white px-3 overflow-y-auto text-center opacity-0 break-words max-h-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:max-h-20">
                 {bannerComponentData?.bannerleftImg4Para}
                </p>
              </div>
            </div>
            
          </div>

          {/* Middle Column */}
          <div className='flex justify-center order-1 lg:order-2'>
            <img src={bannerComponentData?.bannerImg} alt='humanBody' className='h-130 mt-4 sm:mt-0 sm:h-[100%]' />
          </div>

          {/* Right Column */}
          <div className='hidden lg:flex flex-col justify-end items-end order-3 lg:order-3'>
            <h1 className='font-[Raleway] text-xl text-end w-[95%] mt-13'>
              <span className='font-semibold'>{bannerComponentData?.bannerrightParaHighlight}</span>{bannerComponentData?.bannerrightPara}
            </h1>
            <div className="inline-flex items-center group mt-5">
              <button className="bg-[#EC7979] text-sm sm:text-lg p-3 rounded-4xl pr-0 sm:pr-3 px-8 sm:px-12 group-hover:pr-8 font-semibold group-hover:text-white transition-all duration-300 ease-in-out group-hover:bg-[#F05A5A] flex items-center">
                Book a discreet Consultation
                <IoIosArrowDroprightCircle
                  className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-in-out text-3xl sm:text-4xl ml-3"
                />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Banner
