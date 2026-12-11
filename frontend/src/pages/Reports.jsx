import  { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL =
    import.meta.env.VITE_API_URL || "https://pulsework-ai-j5sx.onrender.com";

const api = axios.create({
    baseURL: `${API_BASE_URL}/api/pothole`,
    withCredentials: true
});

const Reports = ({ reports = [] }) => {

    const [reportList, setReportList] = useState(reports);
    const [editId, setEditId] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);

    const initialReport = {
        potholeId: "",
        location: "",
        severity: "Low",
        status: "Pending",
        description: "",
        detectedDate: ""
    };

    const [newReport, setNewReport] = useState(initialReport);

    const [editData, setEditData] = useState({
        ...initialReport
    });

    // GET Reports
    const getReports = async () => {
        try {
            setLoading(true);

            const response = await api.get("/");
            setReportList(response.data);

        } catch (error) {
            console.error("Error fetching reports:", error);
        } finally {
            setLoading(false);
        }
    };

  useEffect(() => {
    const timer = setTimeout(() => {
        getReports();
    }, 0);

    return () => clearTimeout(timer);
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

            window.dispatchEvent(new Event("potholeUpdated"));

            setNewReport({ ...initialReport });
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

            alert("Pothole report updated successfully!");

            window.dispatchEvent(new Event("potholeUpdated"));

            setEditId(null);
            getReports();

        } catch (error) {
            console.error("Error updating report:", error);
            alert(error.response?.data?.message || "Error updating report");
        }
    };

    // DELETE Report
    const deleteReport = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this pothole report?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/${id}`);

            setReportList((prevReports) =>
                prevReports.filter((report) => report._id !== id)
            );

            alert("Pothole report deleted successfully!");
            window.dispatchEvent(new Event("potholeUpdated"));

        } catch (error) {
            console.error("Error deleting report:", error);
            alert(error.response?.data?.message || "Error deleting report");
        }
    };

    // Search Reports
    const filteredReports = reportList.filter((report) =>
        `${report.potholeId} ${report.location} ${report.severity} ${report.status}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    // Severity Colors
    const getSeverityStyle = (severity) => {
        switch (severity) {
            case "High":
                return "bg-red-100 text-red-600";
            case "Medium":
                return "bg-orange-100 text-orange-600";
            default:
                return "bg-emerald-100 text-emerald-600";
        }
    };

    // Status Colors
    const getStatusStyle = (status) => {
        switch (status) {
            case "Resolved":
                return "bg-emerald-100 text-emerald-700";
            case "In Progress":
                return "bg-blue-100 text-blue-700";
            default:
                return "bg-amber-100 text-amber-700";
        }
    };

    const inputStyle =
        "w-full px-4 py-3 rounded-xl border border-purple-100 bg-white text-gray-700 outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 transition";

    return (

        <div className="flex-1 min-h-screen bg-[#F8F6FC] p-4 md:p-8">

            {/* PAGE HEADER */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Reports
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage and monitor all detected pothole reports.
                    </p>
                </div>

                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="bg-[#9273C8] hover:bg-[#7958B5] text-white px-6 py-3 rounded-xl font-semibold shadow-md transition"
                >
                    + Add New Report
                </button>

            </div>

            {/* SUMMARY CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">
                                Total Reports
                            </p>

                            <h2 className="text-3xl font-bold text-gray-800 mt-2">
                                {reportList.length}
                            </h2>
                        </div>

                        <div className="bg-purple-100 text-purple-600 p-4 rounded-xl text-xl">
                            <i className="fa-solid fa-file-lines"></i>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">
                                High Severity
                            </p>

                            <h2 className="text-3xl font-bold text-red-500 mt-2">
                                {reportList.filter(r => r.severity === "High").length}
                            </h2>
                        </div>

                        <div className="bg-red-100 text-red-500 p-4 rounded-xl text-xl">
                            <i className="fa-solid fa-triangle-exclamation"></i>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">
                                Pending
                            </p>

                            <h2 className="text-3xl font-bold text-amber-500 mt-2">
                                {reportList.filter(r => r.status === "Pending").length}
                            </h2>
                        </div>

                        <div className="bg-amber-100 text-amber-600 p-4 rounded-xl text-xl">
                            <i className="fa-solid fa-clock"></i>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">
                                Resolved
                            </p>

                            <h2 className="text-3xl font-bold text-emerald-500 mt-2">
                                {reportList.filter(r => r.status === "Resolved").length}
                            </h2>
                        </div>

                        <div className="bg-emerald-100 text-emerald-600 p-4 rounded-xl text-xl">
                            <i className="fa-solid fa-circle-check"></i>
                        </div>
                    </div>
                </div>

            </div>

            {/* ADD REPORT FORM */}
            {showAddForm && (

                <div className="bg-white rounded-2xl shadow-sm border border-purple-100 p-6 md:p-8 mb-8">

                    <div className="flex justify-between items-center mb-6">

                        <div>
                            <h2 className="text-xl font-bold text-gray-800">
                                Add New Pothole Report
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Enter the pothole detection details.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowAddForm(false)}
                            className="text-gray-400 hover:text-red-500 text-xl"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>

                    </div>

                    <form onSubmit={addReport}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Pothole ID
                                </label>

                                <input
                                    type="text"
                                    name="potholeId"
                                    value={newReport.potholeId}
                                    onChange={handleAddChange}
                                    placeholder="Enter Pothole ID"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Location
                                </label>

                                <input
                                    type="text"
                                    name="location"
                                    value={newReport.location}
                                    onChange={handleAddChange}
                                    placeholder="Enter Location"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Severity
                                </label>

                                <select
                                    name="severity"
                                    value={newReport.severity}
                                    onChange={handleAddChange}
                                    className={inputStyle}
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Status
                                </label>

                                <select
                                    name="status"
                                    value={newReport.status}
                                    onChange={handleAddChange}
                                    className={inputStyle}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Detected Date
                                </label>

                                <input
                                    type="date"
                                    name="detectedDate"
                                    value={newReport.detectedDate}
                                    onChange={handleAddChange}
                                    className={inputStyle}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Description
                                </label>

                                <input
                                    type="text"
                                    name="description"
                                    value={newReport.description}
                                    onChange={handleAddChange}
                                    placeholder="Enter Description"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                        </div>

                        <div className="flex flex-wrap gap-3 mt-7">

                            <button
                                type="submit"
                                className="bg-[#9273C8] hover:bg-[#7958B5] text-white px-7 py-3 rounded-xl font-semibold transition"
                            >
                                <i className="fa-solid fa-plus mr-2"></i>
                                Submit Report
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setShowAddForm(false);
                                    setNewReport({ ...initialReport });
                                }}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-7 py-3 rounded-xl font-semibold transition"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            )}

            {/* REPORTS TABLE */}
            <div className="bg-white rounded-2xl shadow-sm border border-purple-100 overflow-hidden">

                <div className="p-6 border-b border-purple-100 flex flex-col md:flex-row md:justify-between md:items-center gap-4">

                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            Pothole Detection Reports
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            View and update detected pothole records.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">

                        <div className="relative">
                            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>

                            <input
                                type="text"
                                placeholder="Search reports..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-11 pr-4 py-3 border border-purple-100 rounded-xl outline-none focus:ring-2 focus:ring-purple-300 w-full sm:w-64"
                            />
                        </div>

                        <button
                            onClick={getReports}
                            className="bg-purple-50 hover:bg-purple-100 text-[#7958B5] px-5 py-3 rounded-xl font-semibold transition"
                        >
                            <i className="fa-solid fa-rotate mr-2"></i>
                            Refresh
                        </button>

                    </div>

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full text-left min-w-[1000px]">

                        <thead className="bg-[#F3EEFA] text-[#654A91]">

                            <tr>
                                <th className="px-5 py-4 text-sm font-bold">S.No</th>
                                <th className="px-5 py-4 text-sm font-bold">Pothole ID</th>
                                <th className="px-5 py-4 text-sm font-bold">Location</th>
                                <th className="px-5 py-4 text-sm font-bold">Severity</th>
                                <th className="px-5 py-4 text-sm font-bold">Description</th>
                                <th className="px-5 py-4 text-sm font-bold">Status</th>
                                <th className="px-5 py-4 text-sm font-bold">Date</th>
                                <th className="px-5 py-4 text-sm font-bold">Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {loading ? (

                                <tr>
                                    <td colSpan="8" className="text-center py-12 text-purple-600">
                                        Loading reports...
                                    </td>
                                </tr>

                            ) : filteredReports.length === 0 ? (

                                <tr>
                                    <td colSpan="8" className="text-center py-12">

                                        <i className="fa-solid fa-folder-open text-4xl text-purple-200 mb-3"></i>

                                        <p className="text-gray-500 font-medium">
                                            No reports found.
                                        </p>

                                    </td>
                                </tr>

                            ) : (

                                filteredReports.map((report, index) => (

                                    <tr
                                        key={report._id}
                                        className="border-b border-gray-100 hover:bg-purple-50/40 transition"
                                    >

                                        <td className="px-5 py-4 text-gray-600">
                                            {index + 1}
                                        </td>

                                        {/* Pothole ID */}
                                        <td className="px-5 py-4 font-semibold text-[#7958B5]">

                                            {editId === report._id ? (

                                                <input
                                                    className="border border-purple-200 rounded-lg p-2 w-28 outline-none focus:ring-2 focus:ring-purple-200"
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

                                        {/* Location */}
                                        <td className="px-5 py-4 text-gray-700">

                                            {editId === report._id ? (

                                                <input
                                                    className="border border-purple-200 rounded-lg p-2 w-32 outline-none"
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

                                        {/* Severity */}
                                        <td className="px-5 py-4">

                                            {editId === report._id ? (

                                                <select
                                                    className="border border-purple-200 rounded-lg p-2 outline-none"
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

                                            ) : (

                                                <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${getSeverityStyle(report.severity)}`}>
                                                    {report.severity}
                                                </span>

                                            )}

                                        </td>

                                        {/* Description */}
                                        <td className="px-5 py-4 text-gray-600 max-w-[200px]">

                                            {editId === report._id ? (

                                                <input
                                                    className="border border-purple-200 rounded-lg p-2 w-40 outline-none"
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

                                        {/* Status */}
                                        <td className="px-5 py-4">

                                            {editId === report._id ? (

                                                <select
                                                    className="border border-purple-200 rounded-lg p-2 outline-none"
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

                                            ) : (

                                                <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${getStatusStyle(report.status)}`}>
                                                    {report.status}
                                                </span>

                                            )}

                                        </td>

                                        {/* Date */}
                                        <td className="px-5 py-4 text-gray-600">

                                            {editId === report._id ? (

                                                <input
                                                    type="date"
                                                    className="border border-purple-200 rounded-lg p-2 outline-none"
                                                    value={editData.detectedDate}
                                                    onChange={(e) =>
                                                        setEditData({
                                                            ...editData,
                                                            detectedDate: e.target.value
                                                        })
                                                    }
                                                />

                                            ) : (

                                                report.detectedDate
                                                    ? new Date(report.detectedDate).toLocaleDateString()
                                                    : "-"

                                            )}

                                        </td>

                                        {/* Actions */}
                                        <td className="px-5 py-4">

                                            {editId === report._id ? (

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => updateReport(report._id)}
                                                        className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition"
                                                    >
                                                        <i className="fa-solid fa-check mr-1"></i>
                                                        Save
                                                    </button>

                                                    <button
                                                        onClick={() => setEditId(null)}
                                                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-2 rounded-lg text-sm font-semibold transition"
                                                    >
                                                        Cancel
                                                    </button>

                                                </div>

                                            ) : (

                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => editReport(report)}
                                                        className="bg-purple-100 hover:bg-purple-200 text-[#7958B5] px-4 py-2 rounded-lg text-sm font-semibold transition"
                                                    >
                                                        <i className="fa-solid fa-pen-to-square mr-2"></i>
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => deleteReport(report._id)}
                                                        className="bg-red-100 hover:bg-red-200 text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition"
                                                    >
                                                        <i className="fa-solid fa-trash mr-2"></i>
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

                {/* TABLE FOOTER */}
                <div className="p-5 border-t border-purple-100 flex justify-between items-center">

                    <p className="text-sm text-gray-500">
                        Showing {filteredReports.length} of {reportList.length} reports
                    </p>

                    <span className="text-sm font-semibold text-[#7958B5]">
                        PotholeSense AI
                    </span>

                </div>

            </div>

        </div>
    );
};

export default Reports;
