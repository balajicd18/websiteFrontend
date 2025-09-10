import React, { useState } from 'react'
import axios from 'axios'
import Header from '../components/Header'
import AboutBanner from '../components/AboutBanner'
import WhyAssana from '../components/WhyAssana'
import AboutMission from '../components/AboutMission'
import AboutTeam from '../components/AboutTeam'
import AboutFooter from '../components/AboutFooter'
import { useEffect } from 'react'
import AboutPageWhyAssana from '../components/AboutPageWhyAssana'

const AboutUs = () => {

    const [aboutPageData, setAboutPageData] = useState([]);

    useEffect(()=>{
        axios.get('http://localhost:4000/api/aboutPage/dataGet')
        .then((response) => {
            setAboutPageData(response.data.data);

        })
        .catch((error) => {
        console.error("Error:", error);
        });

    },[])
  return (
    <>
    <Header />
    <AboutBanner aboutPageData={aboutPageData}/>
    <AboutPageWhyAssana aboutPageData={aboutPageData}/>
    <AboutMission aboutPageData={aboutPageData}/>
    <AboutTeam aboutPageData={aboutPageData}/>
    <AboutFooter />
    </>
  )
}

export default AboutUs