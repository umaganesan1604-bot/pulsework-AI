
import React, { useState } from 'react';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './components/ProtectedRoute';

import Dashboard from './pages/Dashboard';
import Detection from './pages/Detection';
import RoadMap from './pages/RoadMap';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Admin from './pages/Admin';
import Home from './pages/Home';
import About from './pages/About';
import Crash from './pages/Crash';
import Register from './pages/Register';
import Login from './pages/Login';
import Chatbot from './pages/Chatbot';

import { Routes, Route, Outlet } from 'react-router-dom';

// Protected application layout
const MainLayout = () => {

    return (
        <>
            <Navbar />

            <div className="flex flex-col md:flex-row">

                <ErrorBoundary>
                    <Sidebar />
                </ErrorBoundary>

                <div className="flex-1 min-w-0">
                    <Outlet />
                </div>

            </div>

            <Footer />
        </>
    );
};

const App = () => {

    const [reports, setReports] = useState([]);

    const addReport = (data) => {
        setReports([...reports, data]);
    };

    return (
        <Routes>

            {/* Public Routes */}

            <Route path="/" element={<Register />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            {/* Protected Routes */}

            <Route element={<ProtectedRoute />}>

                <Route element={<MainLayout />}>

                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/admin" element={<Admin />} />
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

                </Route>

            </Route>

        </Routes>
    );
};

export default App;
