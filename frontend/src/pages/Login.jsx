
import React, { useState } from "react";
import { loginPothole } from "../services/PotholeApi";

function Login() {

  const [potholeId, setPotholeId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await loginPothole({
        potholeId: potholeId,
        password: password
      });

      alert(response.message);
    }
    catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (

    <div className="min-h-screen bg-[#F8F7FF] flex items-center justify-center p-5">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-purple-100 overflow-hidden">

        {/* Header */}

        <div className="bg-gradient-to-r from-purple-600 to-indigo-500 p-8 text-center">

          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <i className="fa-solid fa-road text-3xl text-white"></i>
          </div>

          <h1 className="text-2xl font-bold text-white">
            PotholeSense AI
          </h1>

          <p className="text-purple-100 text-sm mt-2">
            Welcome back! Please login to continue.
          </p>

        </div>

        {/* Login Form */}

        <form onSubmit={handleLogin} className="p-7 md:p-8">

          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Login
          </h2>

          <p className="text-gray-500 text-sm mb-7">
            Enter your credentials to access your account.
          </p>

          {/* Pothole ID */}

          <div className="mb-5">

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Pothole ID
            </label>

            <div className="relative">

              <i className="fa-solid fa-id-card absolute left-4 top-1/2 -translate-y-1/2 text-purple-400"></i>

              <input
                type="text"
                placeholder="Enter Pothole ID"
                value={potholeId}
                onChange={(e) => setPotholeId(e.target.value)}
                required
                className="w-full border border-purple-200 bg-[#FBFAFF] rounded-xl pl-11 pr-4 py-3 outline-none text-gray-700 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition"
              />

            </div>

          </div>

          {/* Password */}

          <div className="mb-7">

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">

              <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-purple-400"></i>

              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border border-purple-200 bg-[#FBFAFF] rounded-xl pl-11 pr-4 py-3 outline-none text-gray-700 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition"
              />

            </div>

          </div>

          {/* Login Button */}

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
          >
            Login
            <i className="fa-solid fa-arrow-right"></i>
          </button>

          <p className="text-center text-xs text-gray-400 mt-6">
            Powered by PotholeSense AI
          </p>

        </form>

      </div>

    </div>

  );
}

export default Login;
