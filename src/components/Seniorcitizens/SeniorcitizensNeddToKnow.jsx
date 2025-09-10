import React from 'react'
import piles from '../../assets/images/piles.avif'

const SeniorcitizensNeddToKnow = ({seniorcitizensPageData}) => {
  return (
    <section>
        <div className='max-w-[1600px] bg-[] m-auto overflow-hidden w-[95%] '>
            <div className='grid lg:grid-cols-3 mt-10 lg:mt-30 gap-x-4'>
                <div className='flex flex-col justify-center items-start lg:items-center'>
                    <div>  
                        <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{seniorcitizensPageData?.needToKnowHeading}</h1>
                        <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{seniorcitizensPageData?.needToKnow1Heading}</h1>
                        <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{seniorcitizensPageData?.needToKnow1WhatisPara}</p>
                    </div>
                    <div className=''>  
                        <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-8'>{seniorcitizensPageData?.needToKnow2Heading}</h1>
                        <p className='text-base sm:text-lg font-semibold font-[Raleway] mt-3 w-[100%] '>{seniorcitizensPageData?.needToKnow2WhatisPara1}</p>
                        <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] '>{seniorcitizensPageData?.needToKnow2WhatisPara2}</p>

                    </div>

                    <div className=''>  
                        <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-8'>{seniorcitizensPageData?.needToKnow3Heading}</h1>
                        <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] '>{seniorcitizensPageData?.needToKnow3WhatisPara1}</p>
                        <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] '>{seniorcitizensPageData?.needToKnow3WhatisPara2}</p>

                    </div>

                    <div className=''>  
                        <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-8'>{seniorcitizensPageData?.needToKnow4Heading}</h1>
                        <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] '>{seniorcitizensPageData?.needToKnow4WhatisPara}</p>

                    </div>


                </div>
                <div className='hidden lg:flex justify-center items-center'>
                   <div className='bg-[] h-120 w-90 rounded-3xl'>
                        <img src={seniorcitizensPageData?.needToKnowImg} alt='' className='h-full w-full rounded-3xl object-fit' />
                    </div> 
                </div>
                <div className='flex flex-col justify-center items-center lg:items-center'>
                    <div className='flex flex-col items-end'>

                        <div className='flex flex-col lg:items-end mt-5 lg:mt-0'>  
                            <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold lg:text-right'>{seniorcitizensPageData?.needToKnow5Heading}</h1>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{seniorcitizensPageData?.needToKnow5WhatisPara}</p>
                        </div>

                        <div className='flex flex-col lg:items-end mt-5 lg:mt-0'>  
                            <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold lg:text-right'>{seniorcitizensPageData?.needToKnow6Heading}</h1>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{seniorcitizensPageData?.needToKnow6WhatisPara}</p>
                        </div>

                        
                        <div className='flex flex-col lg:items-end mt-5 lg:mt-0'>  
                            <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold lg:text-right'>{seniorcitizensPageData?.needToKnow7Heading1}</h1>
                            <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold lg:text-right'>{seniorcitizensPageData?.needToKnow7Heading2}</h1>

                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{seniorcitizensPageData?.needToKnow7WhatisPara1}</p>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{seniorcitizensPageData?.needToKnow7WhatisPara2}</p>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{seniorcitizensPageData?.needToKnow7WhatisPara3}</p>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{seniorcitizensPageData?.needToKnow7WhatisPara4}</p>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{seniorcitizensPageData?.needToKnow7WhatisPara5}</p>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default SeniorcitizensNeddToKnow