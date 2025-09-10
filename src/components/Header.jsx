import React, { useState, useEffect } from "react";
import assanaLogo from "../assets/images/assanaLogo.png";
import { RiMenuFold2Fill, RiMenuUnfold2Fill } from "react-icons/ri";
import { Link } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // disable background scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [menuOpen]);

  return (
    <header className="bg-[#EC7979] fixed top-0 w-full rounded-b-full z-50">
      {/* Desktop menu */}
      <div className="hidden lg:flex">
        <div className="flex items-center justify-between max-w-[1600px] m-auto p-2 w-[95%]">
          <div onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })} className="bg-white h-15 w-30 rounded-full flex justify-center items-center">
            <img src={assanaLogo} alt="assanaLogo" className="h-10 cursor-pointer" />
          </div>

          <ul className="flex text-white text-lg font-semibold gap-x-6 font-[Raleway] cursor-pointer">
            <Link className="flex gap-x-4" to={'/'}><li onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</li> </Link>
            <Link className="flex gap-x-4" to={'/aboutus'}><li onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}>About Us</li> </Link>
            <li className="relative group" onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}>Colorectal Clinic
              <ul className="absolute bg-[#EC7979] p-4 border text-white w-80 text-center hidden flex-col gap-y-2 top-7 group-hover:flex">
                {/* <li>Patient Information</li> */}
                <Link to={'/colorectalsymptoms'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>Colorectal Symptoms</li></Link>
                <Link to={'/pilesorhaemorrhoids'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>Piles or Haemorrhoids</li></Link>
                <Link to={'/bandingofpiles'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>Banding Of Piles/Haemorrhoids</li></Link>
                <li></li>
                <Link to={'/lasersurgery'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>Laser Surgery For Piles</li></Link>
               <Link to={'/analfissure'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>Anal Fissure</li></Link>
                <Link to={'/analfistula'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>Anal Fistula</li></Link>
                <Link to={'/afteranalaurgery'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>After Anal Surgery Wound Care</li></Link>
                <Link to={'/pelvicfloorproblems'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>Pelvic Floor Problems</li></Link>
                <Link to={'/colonrectalcancer'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>Colon & Rectal Cancer</li></Link>



              </ul>
            </li> 
            <Link to={'/gutWellnwssPage'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li className="relative group flex gap-x-4">Gut Wellness 
              
              <ul className="absolute bg-[#EC7979] p-4 border text-white w-80 text-center hidden flex-col gap-y-2 top-7 group-hover:flex">
                <Link to={'/gutbrainaxis'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>Gut Brain Axis & The Gut Microbiome</li></Link>
              </ul>
                       
              </li> </Link>
            <li className="relative group flex gap-x-4">Wellness Programmes
              

              <ul className="absolute bg-[#EC7979] p-4 border text-white w-80 text-center hidden flex-col gap-y-2 top-7 group-hover:flex">
                <Link to={'/gutcleanseprogram'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>Colon Hydrotherapy & Gut Cleanse Program</li></Link>
                <Link to={'/assanabuttcheck'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>Assana Butt Check</li></Link>
                <li></li>
                <Link to={'/newmomsprogramme'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>The New Moms Programme</li></Link>
               <Link to={'/menopause'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>The Menopause Programme</li></Link>
                <Link to={'/seniorcitizens'} onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><li>The Senior Citizens Programme</li></Link>
              </ul>
              
            </li> 
          </ul>

          <div className="flex gap-x-4 font-[Raleway]">
            <Link to={"/bookNow"}  onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}><button className="bg-white py-2 px-6 rounded-4xl cursor-pointer">Book Now</button></Link>
            <button  onClick={() =>window.scrollTo({top: document.documentElement.scrollHeight,behavior: "smooth",})} className="bg-white py-2 px-6 rounded-4xl cursor-pointer">Contact Us</button>
          </div>
        </div>
      </div>

      {/* Mobile header */}
      <div className="flex  top-0 lg:hidden items-center justify-between max-w-[1600px] m-auto p-2 w-[80%]">
        <div className="bg-white h-15 w-30 rounded-full flex justify-center items-center">
          <img onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })}  src={assanaLogo} alt="assanaLogo" className="h-10 cursor-pointer" />
        </div>

        <div>
          {menuOpen ? (
            <RiMenuUnfold2Fill
              className="text-4xl font-bold cursor-pointer"
              onClick={() => setMenuOpen((prev) => !prev)}
            />
          ) : (
            <RiMenuFold2Fill
              className="text-4xl font-bold cursor-pointer"
              onClick={() => setMenuOpen((prev) => !prev)}
            />
          )}
        </div>

        {/* Mobile sliding menu */}
        <div
          className={`fixed left-0 top-0 h-screen bg-[#EC7979] w-[70%] sm:w-[65%] md:w-[50%] 
          transform transition-transform duration-500 ease-in-out z-50
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          {/* Logo */}
          <div className="flex justify-center items-center mt-4">
            <div onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })} className="bg-white h-15 w-30 rounded-full flex justify-center items-center">
              <img src={assanaLogo} alt="assanaLogo" className="h-10 cursor-pointer" />
            </div>
          </div>

          {/* Menu list */}
          <ul className="mt-6 flex flex-col text-white text-lg font-semibold gap-y-6 font-[Raleway] text-center cursor-pointer">
            <li onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:bg-[#F05A5A] p-3">Home</li>
            <li onClick={() => document.getElementById("banner")?.scrollIntoView({ behavior: "smooth" })} className="hover:bg-[#F05A5A] p-3">About Us</li>
            <li onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })} className="hover:bg-[#F05A5A] p-3">Services</li>
            <li className="hover:bg-[#F05A5A] p-3">Gut Health</li>
            <li className="hover:bg-[#F05A5A] p-3">Retreats</li>
            <li className="hover:bg-[#F05A5A] p-3">Resources</li>
          </ul>

          {/* Buttons */}
          <div className="flex flex-col gap-y-6 mt-6 font-[Raleway] w-[90%] m-auto">
            <button className="bg-white py-4 px-5 rounded-4xl hover:bg-[#fbe2e2] cursor-pointer">
              Book Now
            </button>
            <button className="bg-white py-4 px-5 rounded-4xl hover:bg-[#fbe2e2] cursor-pointer">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
