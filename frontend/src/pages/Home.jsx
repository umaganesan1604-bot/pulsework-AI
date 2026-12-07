
import React from 'react'

const Home = () => {
  return (
    <div className="flex-1 min-h-screen bg-[#F8F7FF] p-6 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-medium text-purple-600 mb-2">
          PotholeSense AI / Home
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Home
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to your smart road monitoring platform.
        </p>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-100 via-white to-indigo-100 rounded-2xl border border-purple-100 p-8 md:p-12 shadow-sm">

        <div className="relative z-10 max-w-2xl">

          <div className="w-16 h-16 bg-purple-200 rounded-2xl flex items-center justify-center mb-6">
            <i className="fa-solid fa-road text-3xl text-purple-700"></i>
          </div>

          <p className="text-purple-600 font-semibold text-sm mb-3">
            SMART ROAD MONITORING SYSTEM
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight mb-5">
            Welcome to Pothole Detection AI
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-8">
            An AI-based system designed to detect potholes
            and improve road safety.
          </p>

          <div className="flex flex-wrap gap-3 mt-7">
            <span className="px-4 py-2 bg-white rounded-full text-purple-700 text-sm font-medium border border-purple-200">
              <i className="fa-solid fa-brain mr-2"></i>
              AI Technology
            </span>

            <span className="px-4 py-2 bg-white rounded-full text-purple-700 text-sm font-medium border border-purple-200">
              <i className="fa-solid fa-road mr-2"></i>
              Road Monitoring
            </span>

            <span className="px-4 py-2 bg-white rounded-full text-purple-700 text-sm font-medium border border-purple-200">
              <i className="fa-solid fa-shield-halved mr-2"></i>
              Road Safety
            </span>
          </div>

        </div>

        <div className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-purple-200/50 items-center justify-center">
          <div className="w-48 h-48 rounded-full bg-purple-300/40 flex items-center justify-center">
            <i className="fa-solid fa-car-burst text-8xl text-purple-600"></i>
          </div>
        </div>

      </div>

      {/* Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

        <div className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-5">
            <i className="fa-solid fa-brain text-xl text-purple-600"></i>
          </div>

          <h3 className="text-lg font-bold text-gray-800 mb-2">
            AI-Based Detection
          </h3>

          <p className="text-gray-500 text-sm leading-7">
            Designed to identify potholes using Artificial Intelligence.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition">
          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-5">
            <i className="fa-solid fa-location-dot text-xl text-indigo-600"></i>
          </div>

          <h3 className="text-lg font-bold text-gray-800 mb-2">
            Road Monitoring
          </h3>

          <p className="text-gray-500 text-sm leading-7">
            Helps monitor road conditions and identify pothole locations.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition">
          <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mb-5">
            <i className="fa-solid fa-shield-halved text-xl text-violet-600"></i>
          </div>

          <h3 className="text-lg font-bold text-gray-800 mb-2">
            Improved Road Safety
          </h3>

          <p className="text-gray-500 text-sm leading-7">
            Supports better road conditions and safer transportation.
          </p>
        </div>

      </div>

    </div>
  )
}

export default Home
