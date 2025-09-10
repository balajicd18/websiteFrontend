import React from 'react'
import Header from '../components/Header'
import PlevicFloorBanner from '../components/PlevicFloorBanner'
import WhyAssanaPelvicFloor from '../components/WhyAssanaPelvicFloor'
import PlevicAssanaTreat from '../components/PlevicAssanaTreat'
import PlevicBooking from '../components/PlevicBooking'
import Footer from '../components/Footer'
import {colorectalsymptoms} from '../assets/data'
import FrequentlyQA from '../components/FrequentlyQA'
import ColorectalSymptomsNeedToKnown from '../components/ColorectalSymptomsNeedToKnown'
import ColorectalSymptomsWhyAssana from '../components/ColorectalSymptomsWhyAssana'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const ColorectalSymptoms = () => {

  const [colorectalSymptomsPageData, setColorectalSymptomsPageData] = useState([]);
  
      useEffect(()=>{
          axios.get('http://localhost:4000/api/colorectalSymptomsPage/dataGet')
          .then((response) => {
              setColorectalSymptomsPageData(response.data.data);
  
          })
          .catch((error) => {
          console.error("Error:", error);
          });
  
      },[])

    
  return (
    <>
     <Header />
     <PlevicFloorBanner plevicFloorProblem={colorectalSymptomsPageData}/>
     <ColorectalSymptomsNeedToKnown colorectalSymptomsPageData={colorectalSymptomsPageData}/>
     <ColorectalSymptomsWhyAssana colorectalSymptomsPageData={colorectalSymptomsPageData}/>.
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>
  )
}

export default ColorectalSymptoms