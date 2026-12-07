
import React from 'react'

const About = () => {
  return (
    <div className="flex-1 min-h-screen bg-[#F8F7FF] p-6 md:p-8">

      {/* Page Heading */}
      <div className="mb-8">
        <p className="text-sm font-medium text-purple-600 mb-2">
          Learn More About Us
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          About
        </h1>

        <p className="text-gray-500 mt-2">
          Discover our mission to make roads safer and smarter.
        </p>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-100 via-white to-indigo-100 rounded-2xl p-8 md:p-12 mb-8 border border-purple-100">

        <div className="max-w-3xl">
          <div className="w-14 h-14 bg-purple-200 rounded-xl flex items-center justify-center mb-5">
            <i className="fa-solid fa-road text-2xl text-purple-700"></i>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            About Our Project
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-8">
            Pothole Detection AI is a smart road monitoring
            system that identifies potholes using Artificial
            Intelligence and helps improve road conditions.
          </p>
        </div>

      </div>

      {/* Project Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-white rounded-2xl p-7 shadow-sm border border-purple-100 hover:shadow-md transition">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-5">
            <i className="fa-solid fa-brain text-xl text-purple-600"></i>
          </div>

          <h3 className="text-xl font-bold text-gray-800 mb-3">
            Artificial Intelligence
          </h3>

          <p className="text-gray-500 leading-7">
            Our system uses AI technology to identify potholes
            and support smarter road monitoring.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-7 shadow-sm border border-purple-100 hover:shadow-md transition">
          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-5">
            <i className="fa-solid fa-shield-halved text-xl text-indigo-600"></i>
          </div>

          <h3 className="text-xl font-bold text-gray-800 mb-3">
            Safer Roads
          </h3>

          <p className="text-gray-500 leading-7">
            By identifying road damage, the system helps
            improve road conditions and supports safer travel.
          </p>
        </div>

      </div>

      {/* Mission Section */}
      <div className="mt-8 bg-white rounded-2xl p-7 md:p-9 border border-purple-100 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Our Mission
        </h2>

        <p className="text-gray-500 leading-8">
          Our mission is to make road monitoring smarter and
          more efficient through Artificial Intelligence,
          helping identify road damage and contribute to
          safer transportation.
        </p>
      </div>

    </div>
  )
}

export default About
