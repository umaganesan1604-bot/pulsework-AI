
import React, { useState } from "react";
import { registerPothole } from "../services/PotholeApi";

function Register() {

    const [form, setForm] = useState({
        potholeId: "",
        location: "",
        severity: "",
        status: "",
        description: "",
        detectedDate: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await registerPothole(form);
            alert("Pothole registered successfully");

        } catch (error) {
            alert(error.response?.data?.message || "Error registering pothole");
        }
    };

    return (

        <div className="min-h-screen bg-[#F8F7FF] flex justify-center items-center p-5">

            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-purple-100 overflow-hidden">

                {/* Header */}

                <div className="bg-gradient-to-r from-purple-600 to-indigo-500 p-7 md:p-8 text-center">

                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <i className="fa-solid fa-road text-3xl text-white"></i>
                    </div>

                    <h1 className="text-2xl font-bold text-white">
                        PotholeSense AI
                    </h1>

                    <p className="text-purple-100 text-sm mt-2">
                        Register a new pothole record
                    </p>

                </div>

                {/* Form */}

                <form onSubmit={handleSubmit} className="p-6 md:p-8">

                    <div className="mb-7">
                        <h2 className="text-2xl font-bold text-gray-800">
                            Register Pothole
                        </h2>

                        <p className="text-gray-500 text-sm mt-2">
                            Enter the pothole details below.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {/* Pothole ID */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Pothole ID
                            </label>

                            <input
                                type="text"
                                name="potholeId"
                                placeholder="Enter Pothole ID"
                                value={form.potholeId}
                                onChange={handleChange}
                                required
                                className="w-full border border-purple-200 bg-[#FBFAFF] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400 transition"
                            />
                        </div>

                        {/* Location */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Location
                            </label>

                            <input
                                type="text"
                                name="location"
                                placeholder="Enter Location"
                                value={form.location}
                                onChange={handleChange}
                                required
                                className="w-full border border-purple-200 bg-[#FBFAFF] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400 transition"
                            />
                        </div>

                        {/* Severity */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Severity
                            </label>

                            <input
                                type="text"
                                name="severity"
                                placeholder="Enter Severity"
                                value={form.severity}
                                onChange={handleChange}
                                required
                                className="w-full border border-purple-200 bg-[#FBFAFF] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400 transition"
                            />
                        </div>

                        {/* Status */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Status
                            </label>

                            <input
                                type="text"
                                name="status"
                                placeholder="Enter Status"
                                value={form.status}
                                onChange={handleChange}
                                required
                                className="w-full border border-purple-200 bg-[#FBFAFF] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400 transition"
                            />
                        </div>

                        {/* Description */}

                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Description
                            </label>

                            <textarea
                                name="description"
                                placeholder="Enter Pothole Description"
                                value={form.description}
                                onChange={handleChange}
                                required
                                rows="3"
                                className="w-full border border-purple-200 bg-[#FBFAFF] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400 transition resize-none"
                            />
                        </div>

                        {/* Detected Date */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Detected Date
                            </label>

                            <input
                                type="date"
                                name="detectedDate"
                                value={form.detectedDate}
                                onChange={handleChange}
                                required
                                className="w-full border border-purple-200 bg-[#FBFAFF] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400 transition"
                            />
                        </div>

                        {/* Password */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter Password"
                                value={form.password}
                                onChange={handleChange}
                                required
                                className="w-full border border-purple-200 bg-[#FBFAFF] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400 transition"
                            />
                        </div>

                    </div>

                    {/* Submit Button */}

                    <button
                        type="submit"
                        className="w-full mt-7 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
                    >
                        <i className="fa-solid fa-user-plus"></i>
                        Register Pothole
                    </button>

                    <p className="text-center text-xs text-gray-400 mt-5">
                        Powered by PotholeSense AI
                    </p>

                </form>

            </div>

        </div>
    );
}

export default Register;
