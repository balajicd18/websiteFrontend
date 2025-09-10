import React from 'react'
import piles from '../../assets/images/piles.avif'

const MenoPauseNeedToKnow = ({menopausePageData}) => {
  return (
    <section>
        <div className='max-w-[1600px] bg-[] m-auto overflow-hidden w-[95%] '>
            <div className='grid lg:grid-cols-3 mt-10 lg:mt-30 gap-x-4'>
                <div className='flex flex-col justify-center items-start lg:items-center'>
                    <div>  
                        <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{menopausePageData?.needToKnowHeading}</h1>
                        <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold'>{menopausePageData?.needToKnow1Heading}</h1>

                        <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{menopausePageData?.needToKnow1WhatisPara1}</p>
                        <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%]'>{menopausePageData?.needToKnow1WhatisPara2}</p>

                    </div>
                    <div className=''>  
                        <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-8'>{menopausePageData?.needToKnow2Heading}</h1>
                        <p className='text-base sm:text-lg font-semibold font-[Raleway] mt-3 w-[100%] '>{menopausePageData?.needToKnow2WhatisPara1}</p>
                        <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] '>{menopausePageData?.needToKnow2WhatisPara2}</p>

                    </div>

                    <div className=''>  
                        <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-8'>{menopausePageData?.needToKnow3Heading}</h1>
                        <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] '>{menopausePageData?.needToKnow3WhatisPara}</p>

                    </div>

                  

                    <div className=''>  
                        <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold mt-8'>{menopausePageData?.needToKnow5Heading}</h1>
                        <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] '>{menopausePageData?.needToKnow5WhatisPara}</p>

                    </div>
                </div>
                <div className='hidden lg:flex justify-center items-center'>
                   <div className='bg-[] h-120 w-90 rounded-3xl'>
                        <img src={menopausePageData?.needToKnowImg} alt='' className='h-full w-full rounded-3xl object-fit' />
                    </div> 
                </div>
                <div className='flex flex-col justify-center items-center lg:items-center'>
                    <div className='flex flex-col items-end'>

                        <div className='flex flex-col lg:items-end mt-5 lg:mt-8'>  
                            <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold lg:text-right'>{menopausePageData?.needToKnow4Heading}</h1>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{menopausePageData?.needToKnow4WhatisPara}</p>
                        </div>


                        <div className='flex flex-col lg:items-end mt-5 lg:mt-0'>  
                            <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold lg:text-right'>{menopausePageData?.needToKnow6Heading1}</h1>
                            <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold lg:text-right'>{menopausePageData?.needToKnow6Heading2}</h1>

                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{menopausePageData?.needToKnow6WhatisPara1}</p>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{menopausePageData?.needToKnow6WhatisPara2}</p>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{menopausePageData?.needToKnow6WhatisPara3}</p>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{menopausePageData?.needToKnow6WhatisPara4}</p>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{menopausePageData?.needToKnow6WhatisPara5}</p>

                        </div>
                        <div className='flex flex-col lg:items-end mt-5 lg:mt-8'>  
                            <h1 className='text-2xl sm:text-3xl font-[Raleway] font-semibold lg:text-right'>{menopausePageData?.needToKnow7Heading}</h1>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{menopausePageData?.needToKnow7WhatisPara1}</p>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{menopausePageData?.needToKnow7WhatisPara2}</p>
                            <p className='text-base sm:text-lg font-[Raleway] mt-3 w-[100%] lg:text-right'>{menopausePageData?.needToKnow7WhatisPara3}</p>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default MenoPauseNeedToKnow