import React, { useState, useEffect } from 'react'
import axios from 'axios'

const allowedDomain = "https://jsonplaceholder.typicode.com"

const api = axios.create({
  baseURL: allowedDomain
})

// Domain whitelisting
api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL)

  if (url.origin !== allowedDomain) {
    throw new Error("Request to unallowed domain blocked")
  }

  return config
})

const Reports = ({ reports }) => {

  const [reportList, setReportList] = useState(reports)
  const [editId, setEditId] = useState(null)
  const [editData, setEditData] = useState({
    name: "",
    email: "",
    location: "",
    severity: "",
    description: ""
  })

  useEffect(() => {
    setReportList(reports)
  }, [reports])

  // GET Reports
  const getReports = async () => {
    try {
      const response = await api.get("/posts")

      const apiReports = response.data.map((item) => ({
        id: item.id,
        name: item.title,
        email: "",
        location: "",
        severity: "Low",
        description: item.body
      }))

      setReportList(apiReports)

    } catch (error) {
      console.error("Error fetching reports:", error)
    }
  }

  // POST Report
  const addReport = async (report) => {
    try {
      const response = await api.post("/posts", report)

      setReportList([...reportList, {
        ...response.data,
        ...report,
        id: response.data.id
      }])

    } catch (error) {
      console.error("Error adding report:", error)
    }
  }

  // Edit Report
  const editReport = (report, index) => {
    setEditId(index)

    setEditData({
      name: report.name,
      email: report.email,
      location: report.location,
      severity: report.severity,
      description: report.description
    })
  }

  // PUT Update Report
  const updateReport = async (id) => {
    try {
      const response = await api.put(`/posts/${id}`, editData)

      const updatedReports = reportList.map((report, index) =>
        index === editId
          ? { ...report, ...response.data, ...editData }
          : report
      )

      setReportList(updatedReports)
      setEditId(null)

    } catch (error) {
      console.error("Error updating report:", error)
    }
  }

  return (

    <div className="flex-1 bg-gray-100 p-8 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Reports
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">

        <h2 className="text-2xl font-bold mb-5">
          Pothole Detection Reports
        </h2>

        <p className="text-gray-600 mb-5">
          Total Reports: {reportList.length}
        </p>

        <button
          className="mb-5 bg-blue-500 text-white p-2 rounded"
          onClick={getReports}
        >
          Get Reports
        </button>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-blue-100">

              <tr>
                <th className="p-4">S.No</th>
                <th className="p-4">Reporter</th>
                <th className="p-4">Email</th>
                <th className="p-4">Location</th>
                <th className="p-4">Severity</th>
                <th className="p-4">Description</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>

            </thead>

            <tbody>

              {reportList.length === 0 ? (

                <tr>
                  <td colSpan="8" className="p-6 text-center text-gray-500">
                    No reports available. Please add a pothole report.
                  </td>
                </tr>

              ) : (

                reportList.map((report, index) => (

                  <tr key={index} className="border-b">

                    <td className="p-4">{index + 1}</td>

                    <td className="p-4">
                      {editId === index ? (
                        <input
                          className="border p-2 w-32"
                          value={editData.name}
                          onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        />
                      ) : report.name}
                    </td>

                    <td className="p-4">
                      {editId === index ? (
                        <input
                          className="border p-2 w-32"
                          value={editData.email}
                          onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        />
                      ) : report.email}
                    </td>

                    <td className="p-4">
                      {editId === index ? (
                        <input
                          className="border p-2 w-32"
                          value={editData.location}
                          onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                        />
                      ) : report.location}
                    </td>

                    <td className="p-4">
                      {editId === index ? (
                        <select
                          className="border p-2"
                          value={editData.severity}
                          onChange={(e) => setEditData({ ...editData, severity: e.target.value })}
                        >
                          <option value="Low">Low</option>
                          <option value="Medium">Medium</option>
                          <option value="High">High</option>
                        </select>
                      ) : report.severity}
                    </td>

                    <td className="p-4">
                      {editId === index ? (
                        <input
                          className="border p-2 w-40"
                          value={editData.description}
                          onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                        />
                      ) : report.description}
                    </td>

                    <td className="p-4 text-orange-500">
                      Pending
                    </td>

                    <td className="p-4">

                      {editId === index ? (

                        <button
                          className="bg-green-600 text-white p-2 rounded"
                          onClick={() => updateReport(report.id)}
                        >
                          Update
                        </button>

                      ) : (

                        <>
                          <button
                            className="bg-yellow-500 text-white p-2 rounded mb-2"
                            onClick={() => editReport(report, index)}
                          >
                            Edit
                          </button>

                          <button
                            className="bg-blue-500 text-white p-2 rounded"
                            onClick={() => addReport(report)}
                          >
                            POST
                          </button>
                        </>

                      )}

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  )
}

export default Reports