import React from 'react'

import Header from '../components/Header'
import PlevicFloorBanner from '../components/PlevicFloorBanner'
import WhyAssanaPelvicFloor from '../components/WhyAssanaPelvicFloor'
import PlevicAssanaTreat from '../components/PlevicAssanaTreat'
import PlevicBooking from '../components/PlevicBooking'
import Footer from '../components/Footer'
import { lasersurgery} from '../assets/data'
import FrequentlyQA from '../components/FrequentlyQA'
import Banner from '../components/PilesorHaemorrhoids/Banner'
import PilesNeedToKnow from '../components/PilesorHaemorrhoids/PilesNeedToKnow'
import AnalFissureNeedToKnow from '../components/AnalFissure/AnalFissureNeedToKnow'
import LaserSurgeryNeedToKnow from '../components/LaserSurgery/LaserSurgeryNeedToKnow'
import LaserSurgeryWhyAssana from '../components/LaserSurgery/LaserSurgeryWhyAssana'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const LaserSurgery = () => {

  const [laserSurgeryPageData, setLaserSurgeryPageData] = useState([]);
    
        useEffect(()=>{
            axios.get('http://localhost:4000/api/laserSurgeryPage/dataGet')
            .then((response) => {
                setLaserSurgeryPageData(response.data.data);
    
            })
            .catch((error) => {
            console.error("Error:", error);
            });
    
        },[])
  return (
    <>
     <Header />
     <Banner pilesorhaemorrhoids={laserSurgeryPageData}/>
     <LaserSurgeryNeedToKnow laserSurgeryPageData={laserSurgeryPageData}/>
     <LaserSurgeryWhyAssana laserSurgeryPageData={laserSurgeryPageData}/>
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>

  )
}

export default LaserSurgery