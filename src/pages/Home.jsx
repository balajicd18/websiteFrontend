import React, { useState } from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import WhyAssana from '../components/WhyAssana'
import Services from '../components/Services'
import Healing from '../components/Healing'
import PatientSays from '../components/PatientSays'
import FrequentlyQA from '../components/FrequentlyQA'
import TryDemo from '../components/TryDemo'
import Footer from '../components/Footer'
import LandingPage from './LandingPage'

const Home = () => {
      const [whyAssanaComponentData, setWhyAssanaComponentData] = useState([]);
  
  return (
    <>
        
        <Header />
        <LandingPage />
        <Banner />
        <WhyAssana whyassanaComponent='whyassanaComponent'  whyAssanaComponentData={whyAssanaComponentData} setWhyAssanaComponentData={setWhyAssanaComponentData}/>
        <Services />
        <Healing />
        <PatientSays />
        <FrequentlyQA />
        <TryDemo />
        <Footer />
    </>
  )
}

export default Home