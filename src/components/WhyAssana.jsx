import axios from 'axios';
import React, { useEffect, } from 'react'
import { IoIosArrowDroprightCircle } from "react-icons/io";


const WhyAssana = ({whyassanaComponent , whyAssanaComponentData, setWhyAssanaComponentData}) => {

        useEffect(()=>{
            axios.get(`http://localhost:4000/api/${whyassanaComponent}/dataGet`)
            .then((response) => {
                setWhyAssanaComponentData(response.data.data);
    
            })
            .catch((error) => {
            console.error("Error:", error);
            });
    
        },[])

  return (
    <section className='max-w-[1600px] bg-[] m-auto overflow-hidden'>
      <div className='w-[95%] m-auto'>
        <h1 className='font-[Raleway] text-[#EC7979] lg:text-black text-center lg:text-start text-3xl sm:text-4xl lg:text-6xl font-semibold mt-2 lg:mt-30'>{whyAssanaComponentData?.leftHeading}</h1>

        <div className='flex flex-col justify-end items-center lg:items-end'>
            <h1 className='font-[Raleway] font-bold text-base sm:text-xl text-center lg:text-end mt-13'>{whyAssanaComponentData?.rightHeading}</h1>
             <h1 className='font-[Raleway] text-base sm:text-xl text-center lg:text-end w-[100%] lg:w-[70%] mt-4'>
             {whyAssanaComponentData?.rightPara}
            </h1>
        </div>
        <div className='flex justify-center lg:justify-end'>
        <div className="inline-flex items-center group mt-5">
            <button className="bg-[#EC7979] text-sm sm:text-lg p-3 rounded-4xl pr-0 sm:pr-3 px-8 sm:px-12 group-hover:pr-8 font-semibold group-hover:text-white 
                transition-all duration-300 ease-in-out group-hover:bg-[#F05A5A] flex items-center">
                Book a discreet Consultation
                <IoIosArrowDroprightCircle 
                className="opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 
                transition-all duration-300 ease-in-out text-3xl sm:text-4xl ml-3"
                />
            </button>
        </div>
        </div>
      </div>
    </section>
  )
}

export default WhyAssana