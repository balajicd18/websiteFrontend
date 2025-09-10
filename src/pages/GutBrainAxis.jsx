import React from 'react'

import Header from '../components/Header'
import PlevicFloorBanner from '../components/PlevicFloorBanner'
import WhyAssanaPelvicFloor from '../components/WhyAssanaPelvicFloor'
import PlevicAssanaTreat from '../components/PlevicAssanaTreat'
import PlevicBooking from '../components/PlevicBooking'
import Footer from '../components/Footer'
import {colorectalsymptoms,gutbrainaxis} from '../assets/data'
import FrequentlyQA from '../components/FrequentlyQA'
import ColorectalSymptomsNeedToKnown from '../components/ColorectalSymptomsNeedToKnown'
import ColorectalSymptomsWhyAssana from '../components/ColorectalSymptomsWhyAssana'
import GutBrainAxisNeddToKnow from '../components/GutBrainAxis/GutBrainAxisNeddToKnow'
import Services from '../components/GutBrainAxis/Services'
import WhyAssana from '../components/GutBrainAxis/WhyAssana'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const GutBrainAxis = () => {

  const [gutBrainAxisPageData, setgutBrainAxisPageData] = useState([]);
    
        useEffect(()=>{
            axios.get('http://localhost:4000/api/gutBrainAxisPage/dataGet')
            .then((response) => {
                setgutBrainAxisPageData(response.data.data);
    
            })
            .catch((error) => {
            console.error("Error:", error);
            });
    
        },[])
  return (
    <>
     <Header />
     <PlevicFloorBanner plevicFloorProblem={gutBrainAxisPageData}/>
     <GutBrainAxisNeddToKnow gutBrainAxisPageData={gutBrainAxisPageData}/>
     <Services gutBrainAxisPageData={gutBrainAxisPageData}/>.
     <WhyAssana gutBrainAxisPageData={gutBrainAxisPageData}/>
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>
  )
}

export default GutBrainAxis