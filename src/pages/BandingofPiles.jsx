import React from 'react'

import Header from '../components/Header'
import PlevicFloorBanner from '../components/PlevicFloorBanner'
import WhyAssanaPelvicFloor from '../components/WhyAssanaPelvicFloor'
import PlevicAssanaTreat from '../components/PlevicAssanaTreat'
import PlevicBooking from '../components/PlevicBooking'
import Footer from '../components/Footer'
import { lasersurgery, bandingofpiles} from '../assets/data'
import FrequentlyQA from '../components/FrequentlyQA'
import Banner from '../components/PilesorHaemorrhoids/Banner'
import PilesNeedToKnow from '../components/PilesorHaemorrhoids/PilesNeedToKnow'
import AnalFissureNeedToKnow from '../components/AnalFissure/AnalFissureNeedToKnow'
import LaserSurgeryNeedToKnow from '../components/LaserSurgery/LaserSurgeryNeedToKnow'
import LaserSurgeryWhyAssana from '../components/LaserSurgery/LaserSurgeryWhyAssana'
import BandingofPilesNeedToKnow from '../components/BandingofPiles/BandingofPilesNeedToKnow'
import BandingofPilesWhyAssana from '../components/BandingofPiles/BandingofPilesWhyAssana'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const BandingofPiles = () => {

  const [bandingofPilesPageData, setBandingofPilesPageData] = useState([]);
    
        useEffect(()=>{
            axios.get('http://localhost:4000/api/bandingofPilesPage/dataGet')
            .then((response) => {
                setBandingofPilesPageData(response.data.data);
    
            })
            .catch((error) => {
            console.error("Error:", error);
            });
    
        },[])


  return (
    <>
     <Header />
     <Banner pilesorhaemorrhoids={bandingofPilesPageData}/>
     <BandingofPilesNeedToKnow bandingofPilesPageData={bandingofPilesPageData}/>
     <BandingofPilesWhyAssana bandingofPilesPageData={bandingofPilesPageData}/>
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>

  )
}

export default BandingofPiles