import React from 'react'

import Header from '../components/Header'
import PlevicFloorBanner from '../components/PlevicFloorBanner'
import WhyAssanaPelvicFloor from '../components/WhyAssanaPelvicFloor'
import PlevicAssanaTreat from '../components/PlevicAssanaTreat'
import PlevicBooking from '../components/PlevicBooking'
import Footer from '../components/Footer'
import { lasersurgery, newmomsprogramme} from '../assets/data'
import FrequentlyQA from '../components/FrequentlyQA'
import Banner from '../components/PilesorHaemorrhoids/Banner'
import PilesNeedToKnow from '../components/PilesorHaemorrhoids/PilesNeedToKnow'
import AnalFissureNeedToKnow from '../components/AnalFissure/AnalFissureNeedToKnow'
import LaserSurgeryNeedToKnow from '../components/LaserSurgery/LaserSurgeryNeedToKnow'
import LaserSurgeryWhyAssana from '../components/LaserSurgery/LaserSurgeryWhyAssana'
import AssanaButtCheckNeedToKnow from '../components/AssanaButtCheck/AssanaButtCheckNeedToKnow'
import AssanaButtCheckWhyAssana from '../components/AssanaButtCheck/AssanaButtCheckWhyAssana'
import NewMomsProgrammeNeedToKnow from '../components/NewMomsProgramme/NewMomsProgrammeNeedToKnow'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
const NewMomsProgramme = () => {

  const [newMomsProgrammePageData, setnewMomsProgrammePageData] = useState([]);
    
        useEffect(()=>{
            axios.get('http://localhost:4000/api/newMomsPage/dataGet')
            .then((response) => {
                setnewMomsProgrammePageData(response.data.data);
    
            })
            .catch((error) => {
            console.error("Error:", error);
            });
    
        },[])
  
  return (
    <>
     <Header />
     <Banner pilesorhaemorrhoids={newMomsProgrammePageData}/>
     <NewMomsProgrammeNeedToKnow newMomsProgrammePageData={newMomsProgrammePageData}/>
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>
  )
}

export default NewMomsProgramme