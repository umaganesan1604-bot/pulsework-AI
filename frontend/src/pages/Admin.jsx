
import { useState, useEffect } from 'react'

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://pulsework-ai-j5sx.onrender.com"

const Admin = () => {

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPotholes: 0,
    resolved: 0
  })

  const [adminInfo, setAdminInfo] = useState(() => {
    try {
      const storedSettings = localStorage.getItem("potholeSettings")

      if (storedSettings) {
        const settings = JSON.parse(storedSettings)

        return {
          adminName: settings.adminName || "Admin",
          email: settings.email || "admin@gmail.com",
          systemName: settings.systemName || "Pothole Detection AI"
        }
      }
    } catch (err) {
      console.error("Admin information error:", err)
    }

    return {
      adminName: "Admin",
      email: "admin@gmail.com",
      systemName: "Pothole Detection AI"
    }
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // Fetch saved admin information
  const fetchAdminInfo = () => {
    try {
      const storedSettings = localStorage.getItem("potholeSettings")

      if (storedSettings) {
        const settings = JSON.parse(storedSettings)

        setAdminInfo({
          adminName: settings.adminName || "Admin",
          email: settings.email || "admin@gmail.com",
          systemName: settings.systemName || "Pothole Detection AI"
        })
      }
    } catch (err) {
      console.error("Admin information error:", err)
    }
  }

  // Fetch live dashboard statistics
  const fetchStats = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/pothole/dashboard/stats`,
        {
          method: "GET",
          credentials: "include"
        }
      )

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard statistics")
      }

      const data = await response.json()

      if (data.success) {
        setStats({
          totalUsers: data.stats.totalUsers,
          totalPotholes: data.stats.totalPotholes,
          resolved: data.stats.resolved
        })

        setError("")
      }

    } catch (err) {
      console.error("Admin Dashboard Error:", err)
      setError("Unable to load dashboard statistics")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {

    const initialFetch = setTimeout(() => {
      fetchStats()
      fetchAdminInfo()
    }, 0)

    const interval = setInterval(() => {
      fetchStats()
    }, 5000)

    const handleUpdate = () => {
      fetchStats()
      fetchAdminInfo()
    }

    window.addEventListener("potholeUpdated", handleUpdate)

    return () => {
      clearTimeout(initialFetch)
      clearInterval(interval)
      window.removeEventListener("potholeUpdated", handleUpdate)
    }

  }, [])

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "fa-users",
      color: "text-purple-600",
      bg: "bg-purple-100"
    },
    {
      title: "Total Potholes",
      value: stats.totalPotholes,
      icon: "fa-road",
      color: "text-indigo-600",
      bg: "bg-indigo-100"
    },
    {
      title: "Resolved Issues",
      value: stats.resolved,
      icon: "fa-circle-check",
      color: "text-violet-600",
      bg: "bg-violet-100"
    }
  ]

  return (
    <div className="flex-1 min-h-screen bg-[#F8F7FF] p-6 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-medium text-purple-600 mb-2">
          Management Overview
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to Pothole Detection AI Admin Panel
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

        {cards.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl border border-purple-100 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 font-medium mb-3">
                  {item.title}
                </p>

                <h2 className="text-3xl font-bold text-gray-800">
                  {loading ? "..." : item.value}
                </h2>
              </div>

              <div className={`w-14 h-14 rounded-xl ${item.bg} flex items-center justify-center`}>
                <i className={`fa-solid ${item.icon} text-xl ${item.color}`}></i>
              </div>

            </div>
          </div>
        ))}

      </div>

      {error && (
        <div className="mt-4 text-red-500 text-sm">
          {error}
        </div>
      )}

      {/* Admin Information */}
      <div className="mt-8 bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden">

        <div className="p-6 md:p-8 border-b border-purple-100">
          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center">
              <i className="fa-solid fa-user-shield text-2xl text-purple-600"></i>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Admin Information
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Administrator account details
              </p>
            </div>

          </div>
        </div>

        <div className="p-6 md:p-8 space-y-5">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-gray-500 font-medium">Admin Name</p>
            <p className="text-gray-800 font-semibold">
              {adminInfo.adminName}
            </p>
          </div>

          <div className="border-t border-gray-100"></div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-gray-500 font-medium">Email Address</p>
            <p className="text-gray-800 font-semibold break-all">
              {adminInfo.email}
            </p>
          </div>

          <div className="border-t border-gray-100"></div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-gray-500 font-medium">Role</p>
            <span className="w-fit px-4 py-1.5 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold">
              Admin
            </span>
          </div>

          <div className="border-t border-gray-100"></div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-gray-500 font-medium">System</p>
            <p className="text-gray-800 font-semibold">
              {adminInfo.systemName}
            </p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Admin
