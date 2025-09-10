import React from 'react'
import plevic1 from '../../assets/images/plevic1.png'
import plevic2 from '../../assets/images/plevic2.png'
import plevic3 from '../../assets/images/plevic3.png'
  
const GutBrainAxisNeddToKnow = ({gutBrainAxisPageData}) => {
  return (
    <section>
        <div className='max-w-[1600px] bg-[] m-auto overflow-hidden'>
            <div className='grid grid-cols-1   lg:grid-cols-3 lg:grid-rows-2 gap-y-10 lg:gap-y-30 bg-[] w-[95%] m-auto mt-10'>
               <div className='flex col-span-2 lg:col-span-1  justify-center lg:justify-start items-center bg-[] w-full order-1 lg:order-1'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={gutBrainAxisPageData?.needToKnowImg1} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-30 p-2 text-center'>{gutBrainAxisPageData?.needToKnow1Heading}</h1>
                    </div>
               </div>
               <div className='row-span-1 col-span-2 bg-[] order-2 lg:order-2'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{gutBrainAxisPageData?.needToKnow1WhatisHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{gutBrainAxisPageData?.needToKnow1WhatisPara}</p>
               </div>


               



               
               <div className='col-span-2 flex flex-col order-4 lg:order-3'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{gutBrainAxisPageData?.needToKnow2WhatisHeading}</h1>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{gutBrainAxisPageData?.needToKnow2WhatisPara}</p>

               </div>
               <div className='flex col-span-2 lg:col-span-1 justify-center lg:justify-end items-center h-full bg-[#] order-3 lg:order-4'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={gutBrainAxisPageData?.needToKnowImg2} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-30 p-2 text-center'>{gutBrainAxisPageData?.needToKnow2Heading}</h1>
                         
                    </div>
               </div>



               <div className='flex col-span-2 lg:col-span-1 justify-center lg:justify-start items-center order-5 bg-[]'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={gutBrainAxisPageData?.needToKnowImg3} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-30 p-2 text-center'>{gutBrainAxisPageData?.needToKnow3Heading}</h1>

                    </div>
               </div>
               <div className='col-span-2 flex flex-col order-6'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{gutBrainAxisPageData?.needToKnow3WhatisHeading}</h1>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{gutBrainAxisPageData?.needToKnow3WhatisPara}</p>
               </div>

            </div>
        </div>
    </section>
  )
}

export default GutBrainAxisNeddToKnow