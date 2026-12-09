
import { useEffect, useState } from "react";

const defaultSettings = {
  adminName: "Admin",
  email: "admin@gmail.com",
  systemName: "Pothole Detection AI",
};

function Settings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const storedSettings = localStorage.getItem("potholeSettings");

    if (storedSettings) {
      try {
        setSettings({
          ...defaultSettings,
          ...JSON.parse(storedSettings),
        });
      } catch {
        localStorage.removeItem("potholeSettings");
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (
      !settings.adminName.trim() ||
      !settings.email.trim() ||
      !settings.systemName.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    localStorage.setItem("potholeSettings", JSON.stringify(settings));
    setSaved(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7FC] p-5 sm:p-7 lg:p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800">
          Settings
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Manage your profile and system preferences.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Profile Card */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-purple-100 shadow-sm p-7">

            <div className="flex flex-col items-center text-center">

              <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center text-4xl mb-4">
                👤
              </div>

              <h2 className="text-xl font-bold text-gray-800">
                {settings.adminName}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                System Administrator
              </p>

              <span className="mt-5 px-4 py-2 rounded-full bg-purple-50 text-purple-700 text-sm font-semibold">
                🛡 Admin Account
              </span>

            </div>

            <div className="border-t border-gray-100 mt-7 pt-6 space-y-4">

              <p className="text-sm text-gray-600 break-all">
                ✉️ &nbsp; {settings.email}
              </p>

              <p className="text-sm text-gray-600">
                ⚙️ &nbsp; System Administrator
              </p>

            </div>
          </div>

          {/* Settings Form */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-purple-100 shadow-sm p-6 sm:p-8">

            <h2 className="text-xl font-bold text-gray-800">
              System Settings
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Update your account and application information.
            </p>

            <form onSubmit={handleSave}>

              {/* Profile Information */}
              <div className="mt-8">

                <h3 className="text-lg font-semibold text-purple-700 mb-6">
                  👤 Profile Information
                </h3>

                <div className="space-y-5">

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Admin Name
                    </label>

                    <input
                      type="text"
                      name="adminName"
                      value={settings.adminName}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={settings.email}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                    />
                  </div>

                </div>
              </div>

              <div className="border-t border-gray-100 my-8" />

              {/* System Configuration */}
              <div>

                <h3 className="text-lg font-semibold text-purple-700 mb-6">
                  ⚙️ System Configuration
                </h3>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  System Name
                </label>

                <input
                  type="text"
                  name="systemName"
                  value={settings.systemName}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                />

              </div>

              <button
                type="submit"
                className="mt-7 px-7 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl shadow-sm transition"
              >
                💾 Save Settings
              </button>

              {saved && (
                <p className="mt-4 text-sm font-medium text-green-700 bg-green-50 border border-green-100 rounded-lg p-3">
                  ✓ Settings saved successfully!
                </p>
              )}

            </form>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Settings;
