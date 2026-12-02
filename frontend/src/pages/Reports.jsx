
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const api = axios.create({
    baseURL: "http://localhost:5000/api/pothole"
});

const Reports = ({ reports = [] }) => {

    const [reportList, setReportList] = useState(reports);
    const [editId, setEditId] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);

    // Add Report Form Data
    const [newReport, setNewReport] = useState({
        potholeId: "",
        location: "",
        severity: "Low",
        status: "Pending",
        description: "",
        detectedDate: ""
    });

    // Edit Form Data
    const [editData, setEditData] = useState({
        potholeId: "",
        location: "",
        severity: "",
        status: "",
        description: "",
        detectedDate: ""
    });

    // GET Reports
    const getReports = async () => {
        try {
            const response = await api.get("/");
            setReportList(response.data);
        } catch (error) {
            console.error("Error fetching reports:", error);
        }
    };

    useEffect(() => {
        getReports();
    }, []);

    // Handle Add Form Input
    const handleAddChange = (e) => {
        setNewReport({
            ...newReport,
            [e.target.name]: e.target.value
        });
    };

    // POST Add Report
    const addReport = async (e) => {
        e.preventDefault();

        try {
            await api.post("/", newReport);

            alert("Pothole report added successfully!");

            setNewReport({
                potholeId: "",
                location: "",
                severity: "Low",
                status: "Pending",
                description: "",
                detectedDate: ""
            });

            setShowAddForm(false);
            getReports();

        } catch (error) {
            console.error("Error adding report:", error);
            alert(error.response?.data?.message || "Error adding report");
        }
    };

    // Edit Report
    const editReport = (report) => {
        setEditId(report._id);

        setEditData({
            potholeId: report.potholeId,
            location: report.location,
            severity: report.severity,
            status: report.status,
            description: report.description,
            detectedDate: report.detectedDate
                ? new Date(report.detectedDate).toISOString().slice(0, 10)
                : ""
        });
    };

    // PUT Update Report
    const updateReport = async (id) => {
        try {
            await api.put(`/${id}`, {
                ...editData,
                detectedDate: editData.detectedDate || undefined
            });

            alert("Pothole report updated successfully");

            setEditId(null);
            getReports();

        } catch (error) {
            console.error("Error updating report:", error);
            alert(error.response?.data?.message || "Error updating report");
        }
    };

    // DELETE Report
    const deleteReport = async (id) => {

        if (!window.confirm("Are you sure you want to delete this report?")) {
            return;
        }

        try {
            await api.delete(`/${id}`);

            alert("Report deleted successfully");
            getReports();

        } catch (error) {
            console.error("Error deleting report:", error);
            alert("Error deleting report");
        }
    };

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

                {/* BUTTONS */}
                <div className="flex gap-3 mb-5">

                    <button
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                        onClick={getReports}
                    >
                        Get Reports
                    </button>

                    <button
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                        onClick={() => setShowAddForm(!showAddForm)}
                    >
                        + Add Report
                    </button>

                </div>

                {/* ADD REPORT FORM */}
                {showAddForm && (

                    <form
                        onSubmit={addReport}
                        className="bg-gray-50 border p-6 rounded-lg mb-6"
                    >

                        <h2 className="text-xl font-bold mb-5">
                            Add New Pothole Report
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            {/* Pothole ID */}
                            <div>
                                <label className="block mb-2 font-medium">
                                    Pothole ID
                                </label>

                                <input
                                    type="text"
                                    name="potholeId"
                                    value={newReport.potholeId}
                                    onChange={handleAddChange}
                                    placeholder="Enter Pothole ID"
                                    className="border p-3 w-full rounded"
                                    required
                                />
                            </div>

                            {/* Location */}
                            <div>
                                <label className="block mb-2 font-medium">
                                    Location
                                </label>

                                <input
                                    type="text"
                                    name="location"
                                    value={newReport.location}
                                    onChange={handleAddChange}
                                    placeholder="Enter Location"
                                    className="border p-3 w-full rounded"
                                    required
                                />
                            </div>

                            {/* Severity */}
                            <div>
                                <label className="block mb-2 font-medium">
                                    Severity
                                </label>

                                <select
                                    name="severity"
                                    value={newReport.severity}
                                    onChange={handleAddChange}
                                    className="border p-3 w-full rounded"
                                    required
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>

                            {/* Status */}
                            <div>
                                <label className="block mb-2 font-medium">
                                    Status
                                </label>

                                <select
                                    name="status"
                                    value={newReport.status}
                                    onChange={handleAddChange}
                                    className="border p-3 w-full rounded"
                                    required
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                            </div>

                            {/* Date */}
                            <div>
                                <label className="block mb-2 font-medium">
                                    Detected Date
                                </label>

                                <input
                                    type="date"
                                    name="detectedDate"
                                    value={newReport.detectedDate}
                                    onChange={handleAddChange}
                                    className="border p-3 w-full rounded"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block mb-2 font-medium">
                                    Description
                                </label>

                                <input
                                    type="text"
                                    name="description"
                                    value={newReport.description}
                                    onChange={handleAddChange}
                                    placeholder="Enter Description"
                                    className="border p-3 w-full rounded"
                                    required
                                />
                            </div>

                        </div>

                        <div className="flex gap-3 mt-5">

                            <button
                                type="submit"
                                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
                            >
                                Submit Report
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowAddForm(false)}
                                className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>
                )}

                {/* REPORTS TABLE */}
                <div className="overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="bg-blue-100">
                            <tr>
                                <th className="p-4">S.No</th>
                                <th className="p-4">Pothole ID</th>
                                <th className="p-4">Location</th>
                                <th className="p-4">Severity</th>
                                <th className="p-4">Description</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {reportList.length === 0 ? (

                                <tr>
                                    <td
                                        colSpan="8"
                                        className="p-6 text-center text-gray-500"
                                    >
                                        No reports available.
                                    </td>
                                </tr>

                            ) : (

                                reportList.map((report, index) => (

                                    <tr key={report._id} className="border-b">

                                        <td className="p-4">
                                            {index + 1}
                                        </td>

                                        <td className="p-4">
                                            {editId === report._id ? (
                                                <input
                                                    className="border p-2 w-28"
                                                    value={editData.potholeId}
                                                    onChange={(e) =>
                                                        setEditData({
                                                            ...editData,
                                                            potholeId: e.target.value
                                                        })
                                                    }
                                                />
                                            ) : report.potholeId}
                                        </td>

                                        <td className="p-4">
                                            {editId === report._id ? (
                                                <input
                                                    className="border p-2 w-32"
                                                    value={editData.location}
                                                    onChange={(e) =>
                                                        setEditData({
                                                            ...editData,
                                                            location: e.target.value
                                                        })
                                                    }
                                                />
                                            ) : report.location}
                                        </td>

                                        <td className="p-4">
                                            {editId === report._id ? (
                                                <select
                                                    className="border p-2"
                                                    value={editData.severity}
                                                    onChange={(e) =>
                                                        setEditData({
                                                            ...editData,
                                                            severity: e.target.value
                                                        })
                                                    }
                                                >
                                                    <option value="Low">Low</option>
                                                    <option value="Medium">Medium</option>
                                                    <option value="High">High</option>
                                                </select>
                                            ) : report.severity}
                                        </td>

                                        <td className="p-4">
                                            {editId === report._id ? (
                                                <input
                                                    className="border p-2 w-40"
                                                    value={editData.description}
                                                    onChange={(e) =>
                                                        setEditData({
                                                            ...editData,
                                                            description: e.target.value
                                                        })
                                                    }
                                                />
                                            ) : report.description}
                                        </td>

                                        <td className="p-4">
                                            {editId === report._id ? (
                                                <select
                                                    className="border p-2"
                                                    value={editData.status}
                                                    onChange={(e) =>
                                                        setEditData({
                                                            ...editData,
                                                            status: e.target.value
                                                        })
                                                    }
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="In Progress">In Progress</option>
                                                    <option value="Resolved">Resolved</option>
                                                </select>
                                            ) : report.status}
                                        </td>

                                        <td className="p-4">
                                            {report.detectedDate
                                                ? new Date(report.detectedDate).toLocaleDateString()
                                                : "-"}
                                        </td>

                                        <td className="p-4">

                                            {editId === report._id ? (

                                                <button
                                                    className="bg-green-600 text-white p-2 rounded"
                                                    onClick={() => updateReport(report._id)}
                                                >
                                                    Update
                                                </button>

                                            ) : (

                                                <div className="flex flex-col gap-2">

                                                    <button
                                                        className="bg-yellow-500 text-white p-2 rounded"
                                                        onClick={() => editReport(report)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="bg-red-500 text-white p-2 rounded"
                                                        onClick={() => deleteReport(report._id)}
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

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
    );
};

export default Reports;
 