import React from 'react'
import plevic1 from '../../assets/images/plevic1.png'
import plevic2 from '../../assets/images/plevic2.png'
import plevic3 from '../../assets/images/plevic3.png'
  
const AnalFistulaNeedToKnow = ({analFistulaPageData}) => {
  return (
    <section>
        <div className='max-w-[1600px] bg-[] m-auto overflow-hidden'>
            <div className='grid grid-cols-1   lg:grid-cols-3 lg:grid-rows-2 gap-y-10 lg:gap-y-30 bg-[] w-[95%] m-auto mt-10'>
               <div className='flex col-span-2 lg:col-span-1  justify-center lg:justify-start items-center bg-[] w-full order-1 lg:order-1'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={analFistulaPageData?.needToKnowImg1} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{analFistulaPageData?.needToKnow1Heading}</h1>
                    </div>
               </div>
               <div className='row-span-1 col-span-2 bg-[] order-2 lg:order-2'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{analFistulaPageData?.needToKnow1WhatisHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow1WhatisPara1}</p>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow1WhatisPara2}</p>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow1WhatisPara3}</p>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow1WhatisPara4}</p>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow1WhatisPara5}</p>


                    <h1 className='text-3xl font-[Raleway] font-semibold mt-9'>{analFistulaPageData?.needToKnow1SymptomsHeading}</h1>
                    <ul className='font-[Raleway] text-base sm:text-lg mt-3 '>
                        <li>{analFistulaPageData?.needToKnow1SymptomsPara1}</li>
                        <li>{analFistulaPageData?.needToKnow1SymptomsPara2}</li>
                        <li>{analFistulaPageData?.needToKnow1SymptomsPara3}</li>
                        <li>{analFistulaPageData?.needToKnow1SymptomsPara4}</li>
                        <li>{analFistulaPageData?.needToKnow1SymptomsPara5}</li>
                    </ul>

                    <h1 className='text-[#EC7979] text-3xl font-[Raleway] font-semibold mt-9'>{analFistulaPageData?.needToKnow1HelpHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow1HelpPara1}</p>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow1HelpPara2}</p>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow1HelpPara3}</p>


               </div>


               



               
               <div className='col-span-2 flex flex-col order-4 lg:order-3'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{analFistulaPageData?.needToKnow2WhatisHeading}</h1>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow2WhatisPara1}</p>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow2WhatisPara2}</p>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow2WhatisPara3}</p>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow2WhatisPara4}</p>

               </div>
               <div className='flex col-span-2 lg:col-span-1 justify-center lg:justify-end items-center h-full bg-[#] order-3 lg:order-4'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={analFistulaPageData?.needToKnowImg2} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{analFistulaPageData?.needToKnow2Heading}</h1>
                         
                    </div>
               </div>



               <div className='flex col-span-2 lg:col-span-1 justify-center lg:justify-start items-center order-5 bg-[]'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={analFistulaPageData?.needToKnowImg3} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{analFistulaPageData?.needToKnow3Heading}</h1>

                    </div>
               </div>
               <div className='col-span-2 flex flex-col order-6'>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow3WhatisPara1}</p>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow3WhatisPara2}</p>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow3WhatisPara3}</p>
               </div>


               



               
               <div className='col-span-2 flex flex-col order-8 lg:order-7'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{analFistulaPageData?.needToKnow4WhatisHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow4WhatisPara1}</p>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow4WhatisPara2}</p>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow4WhatisPara3}</p>

               </div>
               <div className='flex col-span-2 lg:col-span-1 justify-center  lg:justify-end items-center order-7 lg:order-8  bg-[]'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={analFistulaPageData?.needToKnowImg4} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{analFistulaPageData?.needToKnow4Heading}</h1>
                         
                    </div>
               </div>







                <div className='flex col-span-2 lg:col-span-1 justify-center lg:justify-start items-center order-9 bg-[]'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={analFistulaPageData?.needToKnowImg5} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{analFistulaPageData?.needToKnow5Heading}</h1>

                    </div>
               </div>
               <div className='col-span-2 flex flex-col order-10'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{analFistulaPageData?.needToKnow5WhatisHeading}</h1>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow5WhatisPara1}</p>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow5WhatisPara2}</p>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow5WhatisPara3}</p>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow5WhatisPara4}</p>


                    <h1 className='text-[#EC7979] text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{analFistulaPageData?.needToKnow5Conclusion}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{analFistulaPageData?.needToKnow5ConclusionPara}</p>

               </div>

            </div>
        </div>
    </section>
  )
}

export default AnalFistulaNeedToKnow