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

const PelvicFloorProblems = () => {

  const [pelvicFloorProblemsPageData, setpelvicFloorProblemsPageData] = useState([]);
    
        useEffect(()=>{
            axios.get('http://localhost:4000/api/pelvicFloorPage/dataGet')
            .then((response) => {
                setpelvicFloorProblemsPageData(response.data.data);
    
            })
            .catch((error) => {
            console.error("Error:", error);
            });
    
        },[])
  return (
    <>
     <Header />
     <PlevicFloorBanner plevicFloorProblem={pelvicFloorProblemsPageData}/>
     <PlevicFloorHelp pelvicFloorProblemsPageData={pelvicFloorProblemsPageData} />
     <WhyAssanaPelvicFloor pelvicFloorProblemsPageData={pelvicFloorProblemsPageData}/>
     <PlevicAssanaTreat />
     <FrequentlyQA />
     <PlevicBooking />
     <Footer />
    </>
  )
}

export default PelvicFloorProblems