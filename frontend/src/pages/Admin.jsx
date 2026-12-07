
import React from 'react'

const Admin = () => {

  const stats = [
    {
      title: "Total Users",
      value: "50",
      icon: "fa-users",
      color: "text-purple-600",
      bg: "bg-purple-100"
    },
    {
      title: "Total Potholes",
      value: "120",
      icon: "fa-road",
      color: "text-indigo-600",
      bg: "bg-indigo-100"
    },
    {
      title: "Resolved Issues",
      value: "80",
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

        {stats.map((item, index) => (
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
                  {item.value}
                </h2>
              </div>

              <div className={`w-14 h-14 rounded-xl ${item.bg} flex items-center justify-center`}>
                <i className={`fa-solid ${item.icon} text-xl ${item.color}`}></i>
              </div>

            </div>
          </div>
        ))}

      </div>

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
            <p className="text-gray-800 font-semibold">Administrator</p>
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
              Pothole Detection AI
            </p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Admin
