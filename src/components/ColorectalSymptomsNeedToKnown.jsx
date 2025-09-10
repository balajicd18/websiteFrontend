import React from 'react'
import plevic1 from '../assets/images/plevic1.png'
import plevic2 from '../assets/images/plevic2.png'
import plevic3 from '../assets/images/plevic3.png'
  
const ColorectalSymptomsNeedToKnown = ({colorectalSymptomsPageData}) => {
  return (
    <section>
        <div className='max-w-[1600px] bg-[] m-auto overflow-hidden'>
            <div className='grid grid-cols-1   lg:grid-cols-3 lg:grid-rows-2 gap-y-10 lg:gap-y-30 bg-[] w-[95%] m-auto mt-10'>
               <div className='flex col-span-2 lg:col-span-1  justify-center lg:justify-start items-center bg-[] w-full order-1 lg:order-1'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={colorectalSymptomsPageData?.needToKnowImg1} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{colorectalSymptomsPageData?.needToKnow1Heading}</h1>
                    </div>
               </div>
               <div className='row-span-1 col-span-2 bg-[] order-2 lg:order-2'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{colorectalSymptomsPageData?.needToKnow1WhatisHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow1WhatisPara}</p>

                    <h1 className='text-[#EC7979] text-3xl font-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow1HelpHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow1HelpPara}</p>

                    <h1 className='text-3xl font-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow1SymptomsHeading}</h1>
                    <ul className='font-[Raleway] text-base sm:text-lg mt-3 '>
                        <li>{colorectalSymptomsPageData?.needToKnow1SymptomsPara1}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow1SymptomsPara2}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow1SymptomsPara3}</li>

                        

                    </ul>

               </div>


               



               
               <div className='col-span-2 flex flex-col order-4 lg:order-3'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{colorectalSymptomsPageData?.needToKnow2WhatisHeading}</h1>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow2WhatisPara}</p>

                    <h1 className='text-[#EC7979] text-2xl sm:text-3xlfont-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow2HelpHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow2HelpPara}</p>


                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow2SymptomsHeading}</h1>
                    <ul className='font-[Raleway]text-base sm:text-lg mt-3 '>
                        <li>{colorectalSymptomsPageData?.needToKnow2SymptomsPara1}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow2SymptomsPara2}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow2SymptomsPara3}</li>

                    </ul>

               </div>
               <div className='flex col-span-2 lg:col-span-1 justify-center lg:justify-end items-center h-full bg-[#] order-3 lg:order-4'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={colorectalSymptomsPageData?.needToKnowImg2} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{colorectalSymptomsPageData?.needToKnow2Heading}</h1>
                         
                    </div>
               </div>



               <div className='flex col-span-2 lg:col-span-1 justify-center lg:justify-start items-center order-5 bg-[]'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={colorectalSymptomsPageData?.needToKnowImg3} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{colorectalSymptomsPageData?.needToKnow3Heading}</h1>

                    </div>
               </div>
               <div className='col-span-2 flex flex-col order-6'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{colorectalSymptomsPageData?.needToKnow3WhatisHeading}</h1>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow3WhatisPara}</p>

                    <h1 className='text-[#EC7979] text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow3HelpHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow3HelpPara}</p>

                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow3SymptomsHeading}</h1>
                    <ul className='font-[Raleway] text-base sm:text-lg mt-3 '>
                       <li>{colorectalSymptomsPageData?.needToKnow3SymptomsPara1}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow3SymptomsPara2}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow3SymptomsPara3}</li>

                    </ul>

               </div>


               



               
               <div className='col-span-2 flex flex-col order-8 lg:order-7'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{colorectalSymptomsPageData?.needToKnow4WhatisHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow4WhatisPara}</p>

                    <h1 className='text-[#EC7979] text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow4HelpHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow4HelpPara}</p>

                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow4SymptomsHeading}</h1>
                    <ul className='font-[Raleway] text-base sm:text-lg mt-3 '>
                        <li>{colorectalSymptomsPageData?.needToKnow4SymptomsPara1}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow4SymptomsPara2}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow4SymptomsPara3}</li>

                    </ul>

               </div>
               <div className='flex col-span-2 lg:col-span-1 justify-center  lg:justify-end items-center order-7 lg:order-8  bg-[]'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={colorectalSymptomsPageData?.needToKnowImg4} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{colorectalSymptomsPageData?.needToKnow4Heading}</h1>
                         
                    </div>
               </div>







                <div className='flex col-span-2 lg:col-span-1 justify-center lg:justify-start items-center order-9 bg-[]'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={colorectalSymptomsPageData?.needToKnowImg5} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{colorectalSymptomsPageData?.needToKnow5Heading}</h1>

                    </div>
               </div>
               <div className='col-span-2 flex flex-col order-10'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{colorectalSymptomsPageData?.needToKnow5WhatisHeading}</h1>
                    <p className='text-base sm:text-lg  font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow5WhatisPara}</p>

                    <h1 className='text-[#EC7979] text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow5HelpHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow5HelpPara}</p>

                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow5SymptomsHeading}</h1>
                    <ul className='font-[Raleway] text-base sm:text-lg mt-3 '>
                        <li>{colorectalSymptomsPageData?.needToKnow5SymptomsPara1}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow5SymptomsPara2}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow5SymptomsPara3}</li>

                    </ul>

               </div>


               



               
               <div className='col-span-2 flex flex-col order-12 lg:order-11'>
                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{colorectalSymptomsPageData?.needToKnow6WhatisHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow6WhatisPara}</p>

                    <h1 className='text-[#EC7979] text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow6HelpHeading}</h1>
                    <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{colorectalSymptomsPageData?.needToKnow6HelpPara}</p>

                    <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-9'>{colorectalSymptomsPageData?.needToKnow6SymptomsHeading}</h1>
                    <ul className='font-[Raleway] text-base sm:text-lg mt-3 '>
                        <li>{colorectalSymptomsPageData?.needToKnow6SymptomsPara1}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow6SymptomsPara2}</li>
                        <li>{colorectalSymptomsPageData?.needToKnow6SymptomsPara3}</li>

                    </ul>

               </div>
               <div className='flex col-span-2 lg:col-span-1 justify-center  lg:justify-end items-center order-11 lg:order-12  bg-[]'>
                    <div className='bg-[] h-90 sm:h-110 w-80 rounded-3xl'>
                        <img src={colorectalSymptomsPageData?.needToKnowImg6} className='h-full w-full rounded-3xl' alt='' />
                        <h1 className='text-xl text-white font-bold relative bottom-20 p-2 text-center'>{colorectalSymptomsPageData?.needToKnow6Heading}</h1>
                         
                    </div>
               </div>




             


               



               
              



            </div>
        </div>
    </section>
  )
}

export default ColorectalSymptomsNeedToKnown