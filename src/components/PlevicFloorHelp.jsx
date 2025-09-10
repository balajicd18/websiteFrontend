import React from 'react'
import plevic1 from '../assets/images/plevic1.png'
import plevic2 from '../assets/images/plevic2.png'
import plevic3 from '../assets/images/plevic3.png'
  
const PlevicFloorHelp = ({pelvicFloorProblemsPageData}) => {
  return (
    <section>
        <div className='max-w-[1600px] bg-[] m-auto overflow-hidden'>
            <div className='grid grid-cols-1   lg:grid-cols-3 lg:grid-rows-2 gap-y-10 lg:gap-y-30 bg-[] w-[95%] m-auto mt-10'>
               <div className='flex col-span-2 lg:col-span-1  justify-center lg:justify-start items-center bg-[] w-full order-1 lg:order-1'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={pelvicFloorProblemsPageData?.needToKnowImg1} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{pelvicFloorProblemsPageData?.needToKnow1Heading}</h1>
                    </div>
               </div>
               <div className='row-span-1 col-span-2 bg-[] order-2 lg:order-2'>
                <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{pelvicFloorProblemsPageData?.needToKnow1WhatisHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{pelvicFloorProblemsPageData?.needToKnow1WhatisPara}</p>

                    <h1 className='text-[#EC7979] text-2xl sm:text-3xlfont-[Raleway] font-semibold mt-9'>{pelvicFloorProblemsPageData?.needToKnow1HelpHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{pelvicFloorProblemsPageData?.needToKnow1HelpPara}</p>


                    <h1 className='text-3xl font-[Raleway] font-semibold mt-9'>{pelvicFloorProblemsPageData?.needToKnow1SymptomsHeading}</h1>
                    <ul className='font-[Raleway] text-base sm:text-lg mt-3 '>
                        <li>{pelvicFloorProblemsPageData?.needToKnow1SymptomsPara1}</li>
                        <li>{pelvicFloorProblemsPageData?.needToKnow1SymptomsPara2}</li>
                        <li>{pelvicFloorProblemsPageData?.needToKnow1SymptomsPara3}</li>

                    </ul>

               </div>


               



               
               <div className='col-span-2 flex flex-col order-4 lg:order-3'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{pelvicFloorProblemsPageData?.needToKnow2WhatisHeading}</h1>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{pelvicFloorProblemsPageData?.needToKnow2WhatisPara}</p>

                    <h1 className='text-[#EC7979] text-2xl sm:text-3xlfont-[Raleway] font-semibold mt-9'>{pelvicFloorProblemsPageData?.needToKnow2HelpHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{pelvicFloorProblemsPageData?.needToKnow2HelpPara}</p>


                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{pelvicFloorProblemsPageData?.needToKnow2SymptomsHeading}</h1>
                    <ul className='font-[Raleway]text-base sm:text-lg mt-3 '>
                        <li>{pelvicFloorProblemsPageData?.needToKnow2SymptomsPara1}</li>
                        <li>{pelvicFloorProblemsPageData?.needToKnow2SymptomsPara2}</li>
                        <li>{pelvicFloorProblemsPageData?.needToKnow2SymptomsPara3}</li>

                    </ul>

               </div>
               <div className='flex col-span-2 lg:col-span-1 justify-center lg:justify-end items-center h-full bg-[#] order-3 lg:order-4'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={pelvicFloorProblemsPageData?.needToKnowImg2} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{pelvicFloorProblemsPageData?.needToKnow2Heading}</h1>
                         
                    </div>
               </div>



               <div className='flex col-span-2 lg:col-span-1 justify-center lg:justify-start items-center order-5 bg-[]'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={pelvicFloorProblemsPageData?.needToKnowImg3} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{pelvicFloorProblemsPageData?.needToKnow3Heading}</h1>

                    </div>
               </div>
               <div className='col-span-2 flex flex-col order-6'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{pelvicFloorProblemsPageData?.needToKnow3WhatisHeading}</h1>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{pelvicFloorProblemsPageData?.needToKnow3WhatisPara}</p>

                    <h1 className='text-[#EC7979] text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{pelvicFloorProblemsPageData?.needToKnow3HelpHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{pelvicFloorProblemsPageData?.needToKnow3HelpPara}</p>

                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{pelvicFloorProblemsPageData?.needToKnow3SymptomsHeading}</h1>
                    <ul className='font-[Raleway] text-base sm:text-lg mt-3 '>
                        <li>{pelvicFloorProblemsPageData?.needToKnow3SymptomsPara1}</li>
                        <li>{pelvicFloorProblemsPageData?.needToKnow3SymptomsPara2}</li>
                        <li>{pelvicFloorProblemsPageData?.needToKnow3SymptomsPara3}</li>

                    </ul>

               </div>


               



               
               <div className='col-span-2 flex flex-col order-8 lg:order-7'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{pelvicFloorProblemsPageData?.needToKnow4WhatisHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{pelvicFloorProblemsPageData?.needToKnow4WhatisPara}</p>

                    <h1 className='text-[#EC7979] text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{pelvicFloorProblemsPageData?.needToKnow4HelpHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{pelvicFloorProblemsPageData?.needToKnow4HelpPara}</p>

                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{pelvicFloorProblemsPageData?.needToKnow4SymptomsHeading}</h1>
                    <ul className='font-[Raleway] text-base sm:text-lg mt-3 '>
                        <li>{pelvicFloorProblemsPageData?.needToKnow4SymptomsPara1}</li>
                        <li>{pelvicFloorProblemsPageData?.needToKnow4SymptomsPara2}</li>
                        <li>{pelvicFloorProblemsPageData?.needToKnow4SymptomsPara3}</li>

                    </ul>

               </div>
               <div className='flex col-span-2 lg:col-span-1 justify-center  lg:justify-end items-center order-7 lg:order-8  bg-[]'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={pelvicFloorProblemsPageData?.needToKnowImg4} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{pelvicFloorProblemsPageData?.needToKnow4Heading}</h1>
                         
                    </div>
               </div>
            </div>
        </div>
    </section>
  )
}

export default PlevicFloorHelp