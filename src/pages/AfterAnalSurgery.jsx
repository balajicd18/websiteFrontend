import React from 'react'
import Header from '../components/Header'
import PlevicFloorBanner from '../components/PlevicFloorBanner'
import WhyAssanaPelvicFloor from '../components/WhyAssanaPelvicFloor'
import PlevicAssanaTreat from '../components/PlevicAssanaTreat'
import PlevicBooking from '../components/PlevicBooking'
import Footer from '../components/Footer'
import { afteranalsurgery, bandingofpiles} from '../assets/data'
import FrequentlyQA from '../components/FrequentlyQA'
import Banner from '../components/PilesorHaemorrhoids/Banner'
import PilesNeedToKnow from '../components/PilesorHaemorrhoids/PilesNeedToKnow'
import AnalFissureNeedToKnow from '../components/AnalFissure/AnalFissureNeedToKnow'
import LaserSurgeryNeedToKnow from '../components/LaserSurgery/LaserSurgeryNeedToKnow'
import LaserSurgeryWhyAssana from '../components/LaserSurgery/LaserSurgeryWhyAssana'
import BandingofPilesNeedToKnow from '../components/BandingofPiles/BandingofPilesNeedToKnow'
import BandingofPilesWhyAssana from '../components/BandingofPiles/BandingofPilesWhyAssana'
import AfterAnalSurgeryNeedToKnow from '../components/AfterAnalSurgery/AfterAnalSurgeryNeedToKnow'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const AfterAnalSurgery = () => {

  const [afterAnalSurgeryPageData, setAfterAnalSurgeryPageData] = useState([]);
    
        useEffect(()=>{
            axios.get('http://localhost:4000/api/afterAnalSurgeryPage/dataGet')
            .then((response) => {
                setAfterAnalSurgeryPageData(response.data.data);
    
            })
            .catch((error) => {
            console.error("Error:", error);
            });
    
        },[])
  return (
    <>
     <Header />
     <Banner pilesorhaemorrhoids={afterAnalSurgeryPageData}/>
     <AfterAnalSurgeryNeedToKnow afterAnalSurgeryPageData={afterAnalSurgeryPageData}/>
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>
  )
}

export default AfterAnalSurgery