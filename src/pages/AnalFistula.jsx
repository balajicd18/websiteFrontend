import React from 'react'

import Header from '../components/Header'
import PlevicFloorBanner from '../components/PlevicFloorBanner'
import WhyAssanaPelvicFloor from '../components/WhyAssanaPelvicFloor'
import PlevicAssanaTreat from '../components/PlevicAssanaTreat'
import PlevicBooking from '../components/PlevicBooking'
import Footer from '../components/Footer'
import {colorectalsymptoms,analfistula} from '../assets/data'
import FrequentlyQA from '../components/FrequentlyQA'
import ColorectalSymptomsNeedToKnown from '../components/ColorectalSymptomsNeedToKnown'
import ColorectalSymptomsWhyAssana from '../components/ColorectalSymptomsWhyAssana'
import AnalFistulaNeedToKnow from '../components/AnalFistula/AnalFistulaNeedToKnow'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const AnalFistula = () => {

   const [analFistulaPageData, setAnalFistulaPageData] = useState([]);
    
        useEffect(()=>{
            axios.get('http://localhost:4000/api/analFistulaPage/dataGet')
            .then((response) => {
                setAnalFistulaPageData(response.data.data);
    
            })
            .catch((error) => {
            console.error("Error:", error);
            });
    
        },[])

  return (
    <>
     <Header />
     <PlevicFloorBanner plevicFloorProblem={analFistulaPageData}/>
     <AnalFistulaNeedToKnow analFistulaPageData={analFistulaPageData}/>
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>
  )
}

export default AnalFistula