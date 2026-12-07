
import React, { useState } from 'react';

const Settings = () => {

    const [settings, setSettings] = useState({
        adminName: "Admin",
        email: "admin@gmail.com",
        systemName: "Pothole Detection AI"
    });

    const [saved, setSaved] = useState(false);

    const handleChange = (e) => {
        setSettings({
            ...settings,
            [e.target.name]: e.target.value
        });

        setSaved(false);
    };

    const handleSave = (e) => {
        e.preventDefault();

        setSaved(true);

        setTimeout(() => {
            setSaved(false);
        }, 3000);
    };

    const inputStyle =
        "w-full px-4 py-3 border border-purple-100 rounded-xl outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 transition text-gray-700 bg-white";

    return (

        <div className="flex-1 min-h-screen bg-[#F8F6FC] p-4 md:p-8">

            {/* HEADER */}
            <div className="mb-8">

                <h1 className="text-3xl font-bold text-gray-800">
                    Settings
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage your profile and system preferences.
                </p>

            </div>

            {/* SETTINGS CONTENT */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* LEFT PROFILE CARD */}
                <div className="bg-white rounded-2xl shadow-sm border border-purple-100 p-6 h-fit">

                    <div className="flex flex-col items-center text-center">

                        <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center text-[#9273C8] text-4xl mb-4">
                            <i className="fa-solid fa-user"></i>
                        </div>

                        <h2 className="text-xl font-bold text-gray-800">
                            {settings.adminName || "Admin"}
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            System Administrator
                        </p>

                        <div className="mt-5 bg-purple-50 text-[#7958B5] px-5 py-2 rounded-full text-sm font-semibold">
                            <i className="fa-solid fa-shield-halved mr-2"></i>
                            Admin Account
                        </div>

                    </div>

                    <div className="border-t border-purple-100 mt-6 pt-5">

                        <div className="flex items-center gap-3 text-gray-600 mb-4">
                            <i className="fa-solid fa-envelope text-purple-500"></i>
                            <span className="text-sm break-all">
                                {settings.email}
                            </span>
                        </div>

                        <div className="flex items-center gap-3 text-gray-600">
                            <i className="fa-solid fa-gear text-purple-500"></i>
                            <span className="text-sm">
                                System Administrator
                            </span>
                        </div>

                    </div>

                </div>

                {/* RIGHT SETTINGS FORM */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-purple-100 p-6 md:p-8">

                    <div className="mb-7">

                        <h2 className="text-xl font-bold text-gray-800">
                            System Settings
                        </h2>

                        <p className="text-gray-500 text-sm mt-1">
                            Update your account and application information.
                        </p>

                    </div>

                    <form onSubmit={handleSave}>

                        {/* PROFILE SECTION */}
                        <div className="mb-8">

                            <h3 className="text-lg font-semibold text-[#7958B5] mb-5">
                                <i className="fa-solid fa-user mr-2"></i>
                                Profile Information
                            </h3>

                            <div className="mb-5">

                                <label className="block font-semibold text-gray-700 mb-2">
                                    Admin Name
                                </label>

                                <input
                                    type="text"
                                    name="adminName"
                                    value={settings.adminName}
                                    onChange={handleChange}
                                    placeholder="Enter admin name"
                                    className={inputStyle}
                                    required
                                />

                            </div>

                            <div className="mb-5">

                                <label className="block font-semibold text-gray-700 mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={settings.email}
                                    onChange={handleChange}
                                    placeholder="Enter email address"
                                    className={inputStyle}
                                    required
                                />

                            </div>

                        </div>

                        {/* SYSTEM SECTION */}
                        <div className="border-t border-purple-100 pt-7">

                            <h3 className="text-lg font-semibold text-[#7958B5] mb-5">
                                <i className="fa-solid fa-sliders mr-2"></i>
                                System Configuration
                            </h3>

                            <div className="mb-7">

                                <label className="block font-semibold text-gray-700 mb-2">
                                    System Name
                                </label>

                                <input
                                    type="text"
                                    name="systemName"
                                    value={settings.systemName}
                                    onChange={handleChange}
                                    placeholder="Enter system name"
                                    className={inputStyle}
                                    required
                                />

                            </div>

                        </div>

                        {/* SAVE BUTTON */}
                        <div className="flex flex-wrap items-center gap-4">

                            <button
                                type="submit"
                                className="bg-[#9273C8] hover:bg-[#7958B5] text-white px-7 py-3 rounded-xl font-semibold shadow-sm transition"
                            >
                                <i className="fa-solid fa-floppy-disk mr-2"></i>
                                Save Settings
                            </button>

                            {saved && (

                                <span className="text-emerald-600 font-medium text-sm">
                                    <i className="fa-solid fa-circle-check mr-2"></i>
                                    Settings saved successfully!
                                </span>

                            )}

                        </div>

                    </form>

                </div>

            </div>

            {/* FOOTER */}
            <div className="mt-8 text-center text-sm text-gray-400">
                PotholeSense AI | System Settings
            </div>

        </div>
    );
};

export default Settings;
