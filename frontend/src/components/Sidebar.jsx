
import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
      isActive
        ? 'bg-violet-100 text-violet-700 shadow-sm border-l-4 border-violet-600'
        : 'text-gray-600 hover:bg-purple-50 hover:text-violet-700'
    }`

  const menuItems = [
   { name: 'Dashboard', path: '/dashboard', icon: '📊', end: true },
    { name: 'Pothole Detection', path: '/detection', icon: '🔍' },
    { name: 'Road Map', path: '/roadmap', icon: '🗺️' },
    { name: 'Reports', path: '/reports', icon: '📋' },
    { name: 'Settings', path: '/settings', icon: '⚙️' },
    { name: 'Crash', path: '/crash', icon: '⚠️' }
  ]

  return (

    <aside className="w-full md:w-64 md:min-h-screen bg-white border-r border-purple-100 p-5">

      {/* Sidebar Heading */}

      <div className="mb-7">

        <h2 className="text-lg font-bold text-gray-800">
          Workspace
        </h2>

        <p className="text-xs text-gray-400 mt-1">
          Manage your application
        </p>

      </div>

      {/* Navigation */}

      <nav className="flex flex-row md:flex-col flex-wrap gap-2">

        {menuItems.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={linkStyle}
          >

            <span className="text-lg">
              {item.icon}
            </span>

            <span>
              {item.name}
            </span>

          </NavLink>

        ))}

      </nav>

      {/* Bottom Information */}

      <div className="hidden md:block mt-10 p-4 rounded-2xl bg-gradient-to-br from-violet-100 to-purple-50">

        <div className="text-2xl mb-2">
          💜
        </div>

        <h3 className="font-bold text-violet-800 text-sm">
          PotholeSense AI
        </h3>

        <p className="text-xs text-violet-600 mt-1">
          Smart roads, safer journeys.
        </p>

      </div>

    </aside>

  )
}

export default Sidebar
