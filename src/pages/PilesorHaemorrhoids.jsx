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
const PilesorHaemorrhoids = () => {
  console.log("pilesorhaemorrhoids",pilesorhaemorrhoids);


   const [pilesorHaemorrhoidsPageData, setPilesorHaemorrhoids] = useState([]);
    
        useEffect(()=>{
            axios.get('http://localhost:4000/api/pilesorHaemorrhoidsPage/dataGet')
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
     <Banner pilesorhaemorrhoids={pilesorHaemorrhoidsPageData}/>
     <PilesNeedToKnow pilesorHaemorrhoidsPageData={pilesorHaemorrhoidsPageData}/>
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>
  )
}

export default PilesorHaemorrhoids