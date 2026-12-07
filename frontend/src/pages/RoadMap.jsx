
import React, { useEffect, useMemo, useState } from 'react'

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from 'react-leaflet'

import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Marker colors
const getMarkerColor = (severity) => {
  if (severity === 'High') return '#ef4444'
  if (severity === 'Medium') return '#f59e0b'
  return '#22c55e'
}

// Custom map marker
const createMarkerIcon = (severity) => {

  const color = getMarkerColor(severity)

  return L.divIcon({
    className: '',
    html: `
      <div style="
        width: 20px;
        height: 20px;
        background: ${color};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(0,0,0,0.4);
      "></div>
    `,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  })
}

// Automatically adjust map view
const MapUpdater = ({ locations }) => {

  const map = useMap()

  useEffect(() => {

    if (locations.length === 1) {
      map.setView(locations[0].coordinates, 13)
    } else if (locations.length > 1) {
      const bounds = L.latLngBounds(
        locations.map(item => item.coordinates)
      )

      map.fitBounds(bounds, { padding: [40, 40] })
    }

  }, [locations, map])

  return null
}

const RoadMap = () => {

  const [potholes, setPotholes] = useState([])
  const [coordinates, setCoordinates] = useState({})
  const [loading, setLoading] = useState(true)
  const [mapLoading, setMapLoading] = useState(false)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  // Fetch existing MongoDB pothole records
  useEffect(() => {

    const fetchPotholes = async () => {

      try {

        const response = await fetch(
          'http://localhost:5000/api/pothole',
          {
            method: 'GET',
            credentials: 'include'
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load potholes')
        }

        setPotholes(Array.isArray(data) ? data : [])

      } catch (err) {

        setError(err.message)
        console.error('Road Map Error:', err)

      } finally {

        setLoading(false)

      }

    }

    fetchPotholes()

  }, [])

  // Convert location names into approximate map coordinates
  useEffect(() => {

    const locations = [
      ...new Set(
        potholes
          .map(item => item.location?.trim())
          .filter(Boolean)
      )
    ]

    if (locations.length === 0) return

    let active = true
    const controller = new AbortController()

    const geocodeLocations = async () => {

      setMapLoading(true)

      const results = {}

      try {

        for (let i = 0; i < locations.length; i++) {

          if (!active) return

          // Respect public geocoding service rate limits
          if (i > 0) {
            await new Promise(resolve => setTimeout(resolve, 1100))
          }

          if (!active) return

          const query = encodeURIComponent(
            `${locations[i]}, India`
          )

          const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${query}`,
            {
              signal: controller.signal
            }
          )

          if (!response.ok) continue

          const data = await response.json()

          if (data.length > 0) {

            results[locations[i]] = [
              Number(data[0].lat),
              Number(data[0].lon)
            ]

          }

        }

        if (active) {
          setCoordinates(results)
        }

      } catch (err) {

        if (err.name !== 'AbortError') {
          console.error('Location geocoding error:', err)
        }

      } finally {

        if (active) {
          setMapLoading(false)
        }

      }

    }

    geocodeLocations()

    return () => {
      active = false
      controller.abort()
    }

  }, [potholes])

  // Search and filter
  const filteredPotholes = useMemo(() => {

    return potholes.filter(item => {

      const matchesSearch =
        item.location?.toLowerCase().includes(search.toLowerCase()) ||
        item.potholeId?.toLowerCase().includes(search.toLowerCase())

      const matchesSeverity =
        severityFilter === 'All' ||
        item.severity === severityFilter

      const matchesStatus =
        statusFilter === 'All' ||
        item.status === statusFilter

      return matchesSearch && matchesSeverity && matchesStatus

    })

  }, [potholes, search, severityFilter, statusFilter])

  // Group reports by location to avoid overlapping markers
  const locationGroups = useMemo(() => {

    const groups = {}

    filteredPotholes.forEach(item => {

      const location = item.location?.trim()

      if (!location || !coordinates[location]) return

      if (!groups[location]) {
        groups[location] = {
          location,
          coordinates: coordinates[location],
          potholes: []
        }
      }

      groups[location].potholes.push(item)

    })

    return Object.values(groups)

  }, [filteredPotholes, coordinates])

  // Statistics
  const total = potholes.length

  const high = potholes.filter(
    item => item.severity === 'High'
  ).length

  const pending = potholes.filter(
    item => item.status === 'Pending'
  ).length

  const resolved = potholes.filter(
    item => item.status === 'Resolved'
  ).length

  const statCards = [
    {
      title: 'Total Potholes',
      value: total,
      icon: '🕳️',
      color: 'bg-violet-100 text-violet-700'
    },
    {
      title: 'High Severity',
      value: high,
      icon: '⚠️',
      color: 'bg-red-100 text-red-600'
    },
    {
      title: 'Pending Reports',
      value: pending,
      icon: '⏳',
      color: 'bg-amber-100 text-amber-600'
    },
    {
      title: 'Resolved',
      value: resolved,
      icon: '✅',
      color: 'bg-green-100 text-green-600'
    }
  ]

  const getGroupSeverity = (items) => {

    if (items.some(item => item.severity === 'High')) return 'High'

    if (items.some(item => item.severity === 'Medium')) return 'Medium'

    return 'Low'

  }

  return (

    <div className="flex-1 min-w-0 bg-[#faf8ff] p-5 md:p-8 min-h-screen">

      {/* Heading */}

      <div className="mb-8">

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center text-2xl">
            🗺️
          </div>

          <div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Road Map
            </h1>

            <p className="text-sm text-violet-600 font-medium">
              Interactive Pothole Monitoring
            </p>

          </div>

        </div>

        <p className="text-gray-500 mt-3">
          Explore reported pothole locations and monitor road conditions.
        </p>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        {statCards.map((card, index) => (

          <div
            key={index}
            className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm hover:shadow-md transition"
          >

            <div className="flex justify-between items-center">

              <div>

                <p className="text-sm text-gray-500 font-medium">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {loading ? '...' : card.value}
                </h2>

              </div>

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${card.color}`}>
                {card.icon}
              </div>

            </div>

          </div>

        ))}

      </div>

      {/* Search and Filters */}

      <div className="bg-white rounded-2xl p-5 border border-purple-100 shadow-sm mb-6">

        <h2 className="font-bold text-gray-800 mb-4">
          Search and Filter Locations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search location or pothole ID..."
            className="w-full px-4 py-3 rounded-xl border border-purple-200 bg-[#faf9ff] outline-none focus:ring-2 focus:ring-violet-400"
          />

          <select
            value={severityFilter}
            onChange={e => setSeverityFilter(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-purple-200 bg-[#faf9ff] outline-none focus:ring-2 focus:ring-violet-400"
          >

            <option value="All">All Severities</option>
            <option value="Low">Low Severity</option>
            <option value="Medium">Medium Severity</option>
            <option value="High">High Severity</option>

          </select>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-purple-200 bg-[#faf9ff] outline-none focus:ring-2 focus:ring-violet-400"
          >

            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>

          </select>

        </div>

      </div>

      {/* Map Section */}

      <div className="bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden">

        <div className="p-5 md:p-6 border-b border-purple-100">

          <div className="flex flex-wrap justify-between items-center gap-3">

            <div>

              <h2 className="text-xl font-bold text-gray-800">
                Pothole Location Map
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                {locationGroups.length} mapped areas found
              </p>

            </div>

            <div className="flex flex-wrap gap-3 text-xs font-medium">

              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                High
              </span>

              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                Medium
              </span>

              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                Low
              </span>

            </div>

          </div>

        </div>

        {loading ? (

          <div className="h-[450px] flex items-center justify-center text-violet-600">
            Loading pothole records...
          </div>

        ) : error ? (

          <div className="h-[450px] flex items-center justify-center text-red-500 p-5 text-center">
            {error}
          </div>

        ) : (

          <div className="relative">

            {mapLoading && (
              <div className="absolute top-3 left-3 z-[1000] bg-white px-4 py-2 rounded-lg shadow text-xs text-violet-700">
                Locating reported areas...
              </div>
            )}

            <MapContainer
              center={[20.5937, 78.9629]}
              zoom={5}
              scrollWheelZoom={true}
              className="w-full h-[450px] md:h-[550px] z-0"
            >

              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <MapUpdater locations={locationGroups} />

              {locationGroups.map(group => (

                <Marker
                  key={group.location}
                  position={group.coordinates}
                  icon={createMarkerIcon(
                    getGroupSeverity(group.potholes)
                  )}
                >

                  <Popup>

                    <div className="min-w-[190px] max-w-[260px]">

                      <h3 className="font-bold text-violet-800 text-base mb-2">
                        📍 {group.location}
                      </h3>

                      <p className="text-xs text-gray-500 mb-3">
                        {group.potholes.length} reported pothole(s)
                      </p>

                      {group.potholes.map(item => (

                        <div
                          key={item._id}
                          className="border-t border-gray-200 py-2"
                        >

                          <p className="font-semibold text-gray-800">
                            {item.potholeId}
                          </p>

                          <p className="text-xs mt-1">
                            Severity: {item.severity}
                          </p>

                          <p className="text-xs">
                            Status: {item.status}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            {item.description}
                          </p>

                        </div>

                      ))}

                    </div>

                  </Popup>

                </Marker>

              ))}

            </MapContainer>

          </div>

        )}

        {/* No coordinates found */}

        {!loading && !error && locationGroups.length === 0 && (

          <div className="p-5 text-center text-sm text-gray-500">
            No matching locations could be displayed on the map. Check the location names or filters below.
          </div>

        )}

      </div>

      {/* Location Records */}

      <div className="mt-8 bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden">

        <div className="p-5 border-b border-purple-100">

          <h2 className="text-xl font-bold text-gray-800">
            Reported Locations
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Pothole records matching your selected filters.
          </p>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-purple-50 text-gray-600 text-sm">

              <tr>
                <th className="p-4">Pothole ID</th>
                <th className="p-4">Location</th>
                <th className="p-4">Severity</th>
                <th className="p-4">Status</th>
                <th className="p-4">Map</th>
              </tr>

            </thead>

            <tbody>

              {filteredPotholes.map(item => (

                <tr
                  key={item._id}
                  className="border-t border-purple-50 hover:bg-purple-50/50"
                >

                  <td className="p-4 font-semibold text-gray-800">
                    {item.potholeId}
                  </td>

                  <td className="p-4 text-gray-600">
                    {item.location}
                  </td>

                  <td className="p-4">

                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.severity === 'High'
                        ? 'bg-red-100 text-red-600'
                        : item.severity === 'Medium'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {item.severity}
                    </span>

                  </td>

                  <td className="p-4 text-sm text-gray-600">
                    {item.status}
                  </td>

                  <td className="p-4 text-sm">

                    {coordinates[item.location?.trim()] ? (
                      <span className="text-green-600 font-semibold">
                        Mapped
                      </span>
                    ) : (
                      <span className="text-amber-600 font-semibold">
                        Not located
                      </span>
                    )}

                  </td>

                </tr>

              ))}

              {filteredPotholes.length === 0 && (

                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-400">
                    No pothole records found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Footer Note */}

      <div className="mt-7 p-5 bg-violet-50 border border-violet-100 rounded-2xl">

        <p className="text-sm text-violet-700">
          💜 PotholeSense AI – Monitoring road conditions for safer journeys.
        </p>

        <p className="text-xs text-violet-500 mt-2">
          Map markers represent approximate geocoded areas, not exact pothole coordinates. Map data © OpenStreetMap contributors.
        </p>

      </div>

    </div>

  )

}

export default RoadMap
