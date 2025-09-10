import React from 'react'
import Header from '../components/Header'
import PlevicFloorBanner from '../components/PlevicFloorBanner'
import WhyAssanaPelvicFloor from '../components/WhyAssanaPelvicFloor'
import PlevicAssanaTreat from '../components/PlevicAssanaTreat'
import PlevicBooking from '../components/PlevicBooking'
import Footer from '../components/Footer'
import {colonRectalcancer} from '../assets/data'
import FrequentlyQA from '../components/FrequentlyQA'
import ColorectalSymptomsNeedToKnown from '../components/ColorectalSymptomsNeedToKnown'
import ColorectalSymptomsWhyAssana from '../components/ColorectalSymptomsWhyAssana'
import NeedToKnow from '../components/ColonRectalCancer/NeedToKnow'
import WhyAssana from '../components/ColonRectalCancer/WhyAssana'
import Category from '../components/ColonRectalCancer/Category'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const ColonRectalCancer = () => {

  
    const [colonRectalCancerPageData, setcolonRectalCancerPageData] = useState([]);
    
        useEffect(()=>{
            axios.get('http://localhost:4000/api/colonRectalCancerPage/dataGet')
            .then((response) => {
                setcolonRectalCancerPageData(response.data.data);
    
            })
            .catch((error) => {
            console.error("Error:", error);
            });
    
        },[])


  return (
    <>
    <Header />
     <PlevicFloorBanner plevicFloorProblem={colonRectalCancerPageData}/>
     <NeedToKnow colonRectalCancerPageData={colonRectalCancerPageData}/>
     <Category colonRectalCancerPageData={colonRectalCancerPageData} />
     <WhyAssana colonRectalCancerPageData={colonRectalCancerPageData}/>
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>
  )
}

export default ColonRectalCancer