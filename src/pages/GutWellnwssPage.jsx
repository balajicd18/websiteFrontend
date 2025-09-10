import React from 'react'
import Header from '../components/Header'
import PlevicFloorBanner from '../components/PlevicFloorBanner'
import PlevicFloorHelp from '../components/PlevicFloorHelp'
import WhyAssanaPelvicFloor from '../components/WhyAssanaPelvicFloor'
import PlevicAssanaTreat from '../components/PlevicAssanaTreat'
import PlevicBooking from '../components/PlevicBooking'
import Footer from '../components/Footer'
import {plevicFloorProblem} from '../assets/data'
import FrequentlyQA from '../components/FrequentlyQA'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import GutWellnwssNeedToKnow from '../components/GutWellnwssPage/GutWellnwssNeedToKnow'

const GutWellnwssPage = () => {

  const [gutWellnwssPageData, setgutWellnwssPageData] = useState([]);
    
        useEffect(()=>{
            axios.get('http://localhost:4000/api/putWellnessPage/dataGet')
            .then((response) => {
                setgutWellnwssPageData(response.data.data);
    
            })
            .catch((error) => {
            console.error("Error:", error);
            });
    
        },[])
  return (
    <>
     <Header />
     <PlevicFloorBanner plevicFloorProblem={gutWellnwssPageData}/>
     <GutWellnwssNeedToKnow gutWellnwssPageData={gutWellnwssPageData} />
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>
  )
}

export default GutWellnwssPage