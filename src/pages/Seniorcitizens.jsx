import React from 'react'

import Header from '../components/Header'
import PlevicFloorBanner from '../components/PlevicFloorBanner'
import WhyAssanaPelvicFloor from '../components/WhyAssanaPelvicFloor'
import PlevicAssanaTreat from '../components/PlevicAssanaTreat'
import PlevicBooking from '../components/PlevicBooking'
import Footer from '../components/Footer'
import {pilesorhaemorrhoids, plevicFloorProblem} from '../assets/data'
import FrequentlyQA from '../components/FrequentlyQA'
import Banner from '../components/PilesorHaemorrhoids/Banner'
import PilesNeedToKnow from '../components/PilesorHaemorrhoids/PilesNeedToKnow'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import SeniorcitizensNeddToKnow from '../components/Seniorcitizens/SeniorcitizensNeddToKnow'
import SeniorcitizensWhyAssana from '../components/Seniorcitizens/SeniorcitizensWhyAssana'

const Seniorcitizens = () => {

    const [seniorcitizensPageData, setPilesorHaemorrhoids] = useState([]);
        
            useEffect(()=>{
                axios.get('http://localhost:4000/api/seniorcitizensPage/dataGet')
                .then((response) => {
                    setPilesorHaemorrhoids(response.data.data);
        
                })
                .catch((error) => {
                console.error("Error:", error);
                });
        
            },[])

  return (
     <>
    <Header />
     <PlevicFloorBanner plevicFloorProblem={seniorcitizensPageData}/>
    <SeniorcitizensNeddToKnow seniorcitizensPageData={seniorcitizensPageData} />
    <SeniorcitizensWhyAssana seniorcitizensPageData={seniorcitizensPageData}/>.
    
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>
  )
}

export default Seniorcitizens