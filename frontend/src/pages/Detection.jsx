
import React, { useState } from 'react'

import potholeSchema from '../lib/potholeSchema'

import { useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'

const Detection = ({ addReport }) => {

  const [success, setSuccess] = useState(false)

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm({

    resolver: zodResolver(potholeSchema)

  })

  const submit = (data) => {

    addReport(data)

    setSuccess(true)

    reset()

  }

  const inputStyle =
    "w-full px-4 py-3.5 bg-[#faf9ff] border border-purple-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-400 focus:border-violet-400 transition-all duration-200 text-gray-700 placeholder-gray-400"

  const labelStyle =
    "block text-sm font-semibold text-gray-700 mb-2"

  return (

    <div className="flex-1 min-w-0 bg-[#faf8ff] p-5 md:p-8 min-h-screen">

      {/* Page Heading */}

      <div className="mb-8">

        <div className="flex items-center gap-3 mb-3">

          <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center text-2xl">
            🔍
          </div>

          <div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Pothole Detection
            </h1>

            <p className="text-sm text-violet-600 font-medium">
              Road Damage Reporting
            </p>

          </div>

        </div>

        <p className="text-gray-500 text-sm md:text-base">
          Report potholes and provide accurate road information to help improve road safety.
        </p>

      </div>

      {/* Information Banner */}

      <div className="bg-gradient-to-r from-violet-600 to-purple-500 rounded-2xl p-6 md:p-7 text-white mb-8 shadow-md">

        <div className="flex items-center justify-between gap-4">

          <div>

            <h2 className="text-xl font-bold mb-2">
              Help Make Roads Safer!
            </h2>

            <p className="text-sm text-purple-100 max-w-xl">
              Your pothole reports help identify damaged roads and support better maintenance.
            </p>

          </div>

          <div className="text-5xl hidden sm:block">
            🛣️
          </div>

        </div>

      </div>

      {/* Report Form */}

      <div className="bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden">

        {/* Form Header */}

        <div className="px-6 md:px-8 py-6 border-b border-purple-100 bg-purple-50/50">

          <h2 className="text-xl font-bold text-gray-800">
            Pothole Report Form
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Fill in the details below to submit a pothole report.
          </p>

        </div>

        <form
          onSubmit={handleSubmit(submit)}
          className="p-6 md:p-8 flex flex-col gap-6"
        >

          {/* Reporter Details */}

          <div>

            <h3 className="text-base font-bold text-violet-800 mb-5">
              👤 Reporter Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>

                <label className={labelStyle}>
                  Reporter Name
                </label>

                <input
                  {...register("name")}
                  placeholder="Enter your full name"
                  className={inputStyle}
                />

                <p className="text-red-500 text-xs mt-2">
                  {errors.name?.message}
                </p>

              </div>

              <div>

                <label className={labelStyle}>
                  Email Address
                </label>

                <input
                  {...register("email")}
                  type="email"
                  placeholder="Enter your email address"
                  className={inputStyle}
                />

                <p className="text-red-500 text-xs mt-2">
                  {errors.email?.message}
                </p>

              </div>

            </div>

          </div>

          <div className="border-t border-purple-100"></div>

          {/* Pothole Details */}

          <div>

            <h3 className="text-base font-bold text-violet-800 mb-5">
              📍 Pothole Information
            </h3>

            <div className="flex flex-col gap-5">

              <div>

                <label className={labelStyle}>
                  Road Location
                </label>

                <input
                  {...register("location")}
                  placeholder="Enter road name or location"
                  className={inputStyle}
                />

                <p className="text-red-500 text-xs mt-2">
                  {errors.location?.message}
                </p>

              </div>

              <div>

                <label className={labelStyle}>
                  Pothole Severity
                </label>

                <select
                  {...register("severity")}
                  className={inputStyle + " bg-[#faf9ff]"}
                  defaultValue=""
                >

                  <option value="" disabled>
                    Select pothole severity
                  </option>

                  <option value="Low">
                    Low - Minor Road Damage
                  </option>

                  <option value="Medium">
                    Medium - Moderate Road Damage
                  </option>

                  <option value="High">
                    High - Severe Road Damage
                  </option>

                </select>

                <p className="text-red-500 text-xs mt-2">
                  {errors.severity?.message}
                </p>

              </div>

              <div>

                <label className={labelStyle}>
                  Pothole Description
                </label>

                <textarea
                  {...register("description")}
                  placeholder="Describe the pothole and road condition..."
                  rows="5"
                  className={inputStyle + " resize-none"}
                />

                <p className="text-red-500 text-xs mt-2">
                  {errors.description?.message}
                </p>

              </div>

            </div>

          </div>

          {/* Submit Button */}

          <div className="border-t border-purple-100 pt-6">

            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3.5 bg-gradient-to-r from-violet-600 to-purple-500 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:from-violet-700 hover:to-purple-600 transition-all duration-300"
            >
              Submit Pothole Report →
            </button>

            <p className="text-xs text-gray-400 mt-3">
              Please verify your information before submitting.
            </p>

          </div>

          {/* Success Message */}

          {success && (

            <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl font-semibold flex items-center gap-3">

              <span className="text-xl">
                ✅
              </span>

              <span>
                Pothole report submitted successfully!
              </span>

            </div>

          )}

        </form>

      </div>

      {/* Bottom Information */}

      <div className="mt-7 text-center">

        <p className="text-sm text-gray-400">
          Powered by PotholeSense AI | Building Safer Roads 💜
        </p>

      </div>

    </div>

  )

}

export default Detection
