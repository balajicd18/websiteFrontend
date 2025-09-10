import React from 'react'
import Header from '../components/Header'
import PlevicFloorBanner from '../components/PlevicFloorBanner'
import WhyAssanaPelvicFloor from '../components/WhyAssanaPelvicFloor'
import PlevicAssanaTreat from '../components/PlevicAssanaTreat'
import PlevicBooking from '../components/PlevicBooking'
import Footer from '../components/Footer'
import { analfissure} from '../assets/data'
import FrequentlyQA from '../components/FrequentlyQA'
import Banner from '../components/PilesorHaemorrhoids/Banner'
import PilesNeedToKnow from '../components/PilesorHaemorrhoids/PilesNeedToKnow'
import AnalFissureNeedToKnow from '../components/AnalFissure/AnalFissureNeedToKnow'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const AnalFissure = () => {

  const [analFissurePageData, setAnalFissurePageData] = useState([]);
    
        useEffect(()=>{
            axios.get('http://localhost:4000/api/analFissurePage/dataGet')
            .then((response) => {
                setAnalFissurePageData(response.data.data);
    
            })
            .catch((error) => {
            console.error("Error:", error);
            });
    
        },[])


  return (
    <>
    <Header />
     <Banner pilesorhaemorrhoids={analFissurePageData}/>
     <AnalFissureNeedToKnow analFissurePageData={analFissurePageData}/>
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>
  )
}

export default AnalFissure