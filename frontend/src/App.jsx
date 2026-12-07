import React, { useState } from 'react'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'

import Dashboard from './pages/Dashboard'
import Detection from './pages/Detection'
import RoadMap from './pages/RoadMap'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Admin from './pages/Admin'
import Home from './pages/Home'
import About from './pages/About'
import Crash from './pages/Crash'
import Register from './pages/Register';
import Login from './pages/Login';
import Chatbot from './pages/Chatbot'
import { Routes, Route } from 'react-router-dom'

const App = () => {

  const [reports, setReports] = useState([])

  const addReport = (data) => {
    setReports([...reports, data])
  }

  return (
    <>

      <Navbar />

      <div className="flex flex-col md:flex-row">

        <ErrorBoundary>
          <Sidebar />
        </ErrorBoundary>

        <div className="flex-1 min-w-0">

          <Routes>

            <Route path="/" element={<Dashboard />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route
              path="/detection"
              element={<Detection addReport={addReport} />}
            />

            <Route path="/roadmap" element={<RoadMap />} />

            <Route
              path="/reports"
              element={<Reports reports={reports} />}
            />

            <Route path="/settings" element={<Settings />} />
            <Route path="/crash" element={<Crash />} />

          </Routes>

        </div>

      </div>

      <Footer />

    </>
  )
}

export default App