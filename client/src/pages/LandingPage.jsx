import React, { useState } from 'react'
import { APP_FEATURES } from '../utils/data'
import { useNavigate } from 'react-router-dom'
import {LuSparkles} from "react-icons/lu"
import Login from './Auth/Login'
import SignUp from './Auth/SignUp'

const LandingPage = () => {

  const navigate = useNavigate();

  const [openAuthModel , setOpenAuthModel] = useState(false)
  const [currentPage , setCurrentPage] = useState("Login")

  const handleCTA = ()=>{};

  return (
    <>
   <div className="w-full min-h-full bg-blue-50">
  <div className="w-[500px] h-[500px] bg-blue-200/20 blur-[65px] absolute top-0 left-5"></div>

  <div className="container mx-auto px-4 pt-6 pb-[200px] relative z-10">
    {/* header */}
    <header className="flex justify-between items-center mb-16">
      <div className="text-xl text-blue-900 font-bold">
        Interview Prep AI
      </div>
      <button
        className="bg-gradient-to-r from-blue-500 to-blue-600 text-sm font-semibold text-white px-7 py-2.5 rounded-full hover:bg-blue-800 hover:text-white border border-white transition-colors cursor-pointer"
        onClick={() => setOpenAuthModel(true)}
      >
        Login/Sign Up
      </button>
    </header>

    {/* hero content */}
    <div className="flex flex-col md:flex-row items-center">
      <div className="w-full md:w-1/2 pr-4 mb-8 md:mb-0">
        <div className="flex items-center justify-left mb-2">
          <div className="flex items-center gap-2 text-[14px] text-blue-600 font-semibold bg-blue-100 px-3 py-1 rounded-full border border-blue-300">
            <LuSparkles /> Powered
          </div>
        </div>

        <h1 className="text-5xl text-blue-900 font-medium mb-6 leading-tight text-center">
          Ace Interview With <br />
          <span className="text-blue-500 hover:text-blue-700 animate-pulse transition duration-300 ease-in-out">
            AI-Powered
          </span>{" "}
          Learning
        </h1>
      </div>

      <div className="w-full md:w-1/2">
        <p className="text-[17px] text-blue-900 mr-0 md:mr-20 mb-6">
          Get role-specific questions, expand answers when you need time,
          dive deeper into concepts, and organize everything your way.
          From preparation to mastery — your ultimate interview toolkit is here.
        </p>

        <button
          className="bg-gradient-to-r from-blue-600 to-blue-400 text-sm font-semibold text-white px-7 py-2.5 rounded-full hover:from-blue-700 hover:to-blue-500 hover:text-white border border-blue-200 transition-colors cursor-pointer animate-pulse duration-300 ease-in-out"
          onClick={handleCTA}
        >
          Get Started
        </button>
      </div>
    </div>
  </div>
</div>

    <div className='w-full min-h-full relative z-10 mb-56'>

   <div className="w-full bg-gradient-to-b from-blue-50 to-blue-100 py-12">
  <section className="flex items-center justify-center -mt-36">
    <img 
      src="heroImage.png"
      alt="Hero Image"
      className="w-[70vw] h-[35vw] rounded-lg shadow-xl border-4 border-blue-300 hover:scale-105 transition-transform duration-500"
    />
  </section>
</div>

 <div className="w-full py-12 bg-gradient-to-b from-blue-50 to-blue-100">
  <div className="max-w-6xl mx-auto px-6">
    <section className="text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold text-blue-700 mb-10">
        Features That Make You Shine
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {APP_FEATURES.slice(0,3).map((feature) => (
          <div
            key={feature.id}
            className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  </div>
</div>

    </div>

    

<Modal 
  isOpen={openAuthModel}
  onClose={() => {
    setOpenAuthModel(false);
    setCurrentPage("Login");
  }}
  hideHeader
>
  <div>
    {currentPage === "Login" && (
      <Login setCurrentPage={setCurrentPage} />
    )}

    {currentPage === "signup" && (
      <SignUp setCurrentPage={setCurrentPage} />
    )}
  </div>
</Modal>

    </>
    
  )
}

export default LandingPage