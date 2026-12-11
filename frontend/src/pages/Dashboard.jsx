
import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import socket from '../services/socket';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function Dashboard() {

    const [stats, setStats] = useState({
        totalPotholes: 0,
        detectedToday: 0,
        resolved: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    // Socket states
    const [socketConnected, setSocketConnected] = useState(socket.connected);
    const [activities, setActivities] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState('');

    // Fetch Dashboard Statistics
    const fetchStats = useCallback(async () => {
        try {
            setError(false);
            setLoading(true);

            const response = await fetch(
                `${API_BASE_URL}/api/pothole/dashboard/stats`,
                {
                    method: "GET",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || `HTTP Error: ${response.status}`
                );
            }

            if (!data.stats) {
                throw new Error("Dashboard statistics not found");
            }

            setStats({
                totalPotholes: data.stats.totalPotholes ?? 0,
                detectedToday: data.stats.detectedToday ?? 0,
                resolved: data.stats.resolved ?? 0
            });

        } catch (error) {
            console.error("Dashboard error:", error);
            setError(true);
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch Activity History from MongoDB
    const fetchActivities = useCallback(async () => {
        try {
            const response = await fetch(
                `${API_BASE_URL}/api/pothole/activities`,
                {
                    method: "GET",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to fetch activities"
                );
            }

            const formattedActivities = (data.activities || []).map(
                (activity) => ({
                    ...activity,
                    id: activity._id,
                    time: new Date(activity.createdAt)
                })
            );

            setActivities(formattedActivities.slice(0, 10));

        } catch (error) {
            console.error("Activity History Error:", error);
        }
    }, []);

    // Dashboard and Socket.io Events
    useEffect(() => {

        // Schedule initial API calls outside the effect body
        const initialFetch = setTimeout(() => {
            fetchStats();
            fetchActivities();

            if (socket.connected) {
                setSocketConnected(true);
            }
        }, 0);

        const handleUpdate = () => {
            fetchStats();
            fetchActivities();
        };

        window.addEventListener("potholeUpdated", handleUpdate);

        // Socket connection
        const handleConnect = () => {
            setSocketConnected(true);
            console.log("Socket connected:", socket.id);
        };

        const handleDisconnect = () => {
            setSocketConnected(false);
        };

        const handleConnectError = (err) => {
            setSocketConnected(false);
            console.log("Socket connection error:", err.message);
        };

        // Live activity
        const handleActivity = (data) => {
            setActivities((prev) => [
                {
                    ...data,
                    id: Date.now() + Math.random(),
                    time: new Date()
                },
                ...prev
            ].slice(0, 10));

            fetchStats();
        };

        // Notification event
        const handleNotification = (data) => {
            setNotifications((prev) => [
                {
                    id: Date.now() + Math.random(),
                    text: data.message || "New notification",
                    time: new Date()
                },
                ...prev
            ].slice(0, 10));
        };

        // Chat event
        const handleChatMessage = (data) => {
            setMessages((prev) => [
                ...prev,
                {
                    ...data,
                    id: Date.now() + Math.random()
                }
            ]);
        };

        // Register listeners before connecting
        socket.on("connect", handleConnect);
        socket.on("disconnect", handleDisconnect);
        socket.on("connect_error", handleConnectError);

        socket.on("pothole:activity", handleActivity);
        socket.on("notification:new", handleNotification);
        socket.on("chat:message", handleChatMessage);

        // Connect socket
        socket.connect();

        return () => {

            clearTimeout(initialFetch);

            window.removeEventListener("potholeUpdated", handleUpdate);

            socket.off("connect", handleConnect);
            socket.off("disconnect", handleDisconnect);
            socket.off("connect_error", handleConnectError);

            socket.off("pothole:activity", handleActivity);
            socket.off("notification:new", handleNotification);
            socket.off("chat:message", handleChatMessage);

            socket.disconnect();
        };

    }, [fetchStats, fetchActivities]);

    // Send Chat Message
    const sendMessage = (e) => {
        e.preventDefault();

        const trimmedMessage = message.trim();

        if (!trimmedMessage || !socketConnected) {
            return;
        }

        socket.emit("chat:send", {
            message: trimmedMessage
        });

        setMessage('');
    };

    // Statistics Cards
    const statCards = [
        {
            title: 'Total Potholes',
            value: stats.totalPotholes,
            icon: '🕳️',
            description: 'Total reported potholes',
            color: 'bg-purple-100',
            iconColor: 'text-purple-600',
            border: 'border-purple-100'
        },
        {
            title: 'Detected Today',
            value: stats.detectedToday,
            icon: '🔍',
            description: 'New potholes detected today',
            color: 'bg-indigo-100',
            iconColor: 'text-indigo-600',
            border: 'border-indigo-100'
        },
        {
            title: 'Resolved',
            value: stats.resolved,
            icon: '✅',
            description: 'Successfully resolved potholes',
            color: 'bg-emerald-100',
            iconColor: 'text-emerald-600',
            border: 'border-emerald-100'
        }
    ];

    // Quick Actions
    const quickActions = [
        {
            title: 'Pothole Detection',
            description: 'Upload road images and detect potholes using AI.',
            icon: '🔍',
            link: '/detection',
            button: 'Start Detection',
            color: 'bg-purple-100',
            iconColor: 'text-purple-600'
        },
        {
            title: 'Road Map',
            description: 'Explore pothole locations and monitor road conditions.',
            icon: '🗺️',
            link: '/roadmap',
            button: 'View Map',
            color: 'bg-indigo-100',
            iconColor: 'text-indigo-600'
        },
        {
            title: 'Reports',
            description: 'View and manage submitted pothole reports.',
            icon: '📋',
            link: '/reports',
            button: 'View Reports',
            color: 'bg-pink-100',
            iconColor: 'text-pink-600'
        }
    ];

    return (

        <div className="flex-1 min-w-0 min-h-screen bg-[#F8F6FC] p-4 md:p-8">

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-7">

                <div>
                    <p className="text-sm font-semibold text-[#9273C8] mb-1">
                        POTHOLESENSE AI
                    </p>

                    <h1 className="text-3xl font-bold text-gray-800">
                        Dashboard
                    </h1>

                    <p className="text-gray-500 mt-2 text-sm">
                        Monitor potholes and track road conditions.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">

                    <span className={`px-4 py-3 rounded-xl text-sm font-semibold ${
                        socketConnected
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'bg-red-50 text-red-600 border border-red-200'
                    }`}>
                        <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                            socketConnected ? 'bg-green-500' : 'bg-red-500'
                        }`}></span>

                        {socketConnected ? 'Live Connected' : 'Disconnected'}
                    </span>

                    <button
                        onClick={() => {
                            fetchStats();
                            fetchActivities();
                        }}
                        disabled={loading}
                        className="bg-white border border-purple-200 text-[#7958B5] px-5 py-3 rounded-xl font-semibold hover:bg-purple-50 transition shadow-sm disabled:opacity-50"
                    >
                        <i className="fa-solid fa-rotate mr-2"></i>
                        {loading ? 'Loading...' : 'Refresh Statistics'}
                    </button>

                </div>

            </div>

            {/* WELCOME BANNER */}
            <div className="relative overflow-hidden bg-gradient-to-r from-[#9273C8] via-[#A58BD4] to-[#C0A9E5] rounded-2xl p-7 md:p-10 text-white shadow-lg mb-9">

                <div className="absolute -right-10 -top-16 w-64 h-64 bg-white/10 rounded-full"></div>
                <div className="absolute right-32 -bottom-24 w-48 h-48 bg-white/10 rounded-full"></div>

                <div className="relative flex flex-col md:flex-row justify-between items-center gap-6">

                    <div className="max-w-2xl">

                        <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-xs font-semibold mb-5">
                            <span className="w-2 h-2 bg-emerald-300 rounded-full"></span>
                            AI POWERED ROAD MONITORING
                        </div>

                        <h2 className="text-2xl md:text-4xl font-bold mb-4">
                            Welcome to PotholeSense AI!
                        </h2>

                        <p className="text-purple-50 text-sm md:text-base leading-relaxed">
                            Monitor potholes, track road conditions and help create safer roads with AI-powered detection.
                        </p>

                        <Link
                            to="/detection"
                            className="inline-flex items-center gap-2 mt-7 bg-white text-[#7958B5] px-6 py-3 rounded-xl font-bold hover:bg-purple-50 transition shadow-md"
                        >
                            <i className="fa-solid fa-camera"></i>
                            Start Detection
                            <i className="fa-solid fa-arrow-right text-sm"></i>
                        </Link>

                    </div>

                    <div className="text-7xl md:text-9xl drop-shadow-lg">
                        🛣️
                    </div>

                </div>

            </div>

            {/* STATISTICS HEADER */}
            <div className="flex justify-between items-center mb-5">

                <div>
                    <h2 className="text-xl font-bold text-gray-800">
                        Pothole Statistics
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Overview of pothole detection activities
                    </p>
                </div>

                <span className="text-xs bg-purple-100 text-[#7958B5] px-3 py-2 rounded-full font-semibold">
                    Live Overview
                </span>

            </div>

            {/* ERROR MESSAGE */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mb-5 flex justify-between items-center gap-3">

                    <span className="text-sm">
                        Unable to fetch dashboard statistics. Please check your backend connection or login session.
                    </span>

                    <button
                        onClick={fetchStats}
                        className="font-semibold underline shrink-0"
                    >
                        Retry
                    </button>

                </div>
            )}

            {/* STATISTICS CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-10">

                {statCards.map((card, index) => (

                    <div
                        key={index}
                        className={`bg-white rounded-2xl p-6 border ${card.border} shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
                    >

                        <div className="flex justify-between items-start">

                            <div>
                                <p className="text-sm font-semibold text-gray-500">
                                    {card.title}
                                </p>

                                <h2 className="text-4xl font-bold text-gray-800 mt-4">
                                    {loading ? '...' : (card.value ?? 0)}
                                </h2>
                            </div>

                            <div className={`w-14 h-14 rounded-2xl ${card.color} ${card.iconColor} flex items-center justify-center text-2xl`}>
                                {card.icon}
                            </div>

                        </div>

                        <div className="border-t border-gray-100 mt-6 pt-4">
                            <p className="text-xs text-gray-400">
                                <i className="fa-solid fa-chart-line mr-2 text-purple-400"></i>
                                {card.description}
                            </p>
                        </div>

                    </div>

                ))}

            </div>

            {/* LIVE ACTIVITY + NOTIFICATIONS */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-9">

                {/* ACTIVITY FEED */}
                <div className="bg-white border border-purple-100 rounded-2xl p-6 shadow-sm">

                    <div className="flex justify-between items-center mb-5">

                        <div>
                            <h2 className="text-xl font-bold text-gray-800">
                                <i className="fa-solid fa-clock-rotate-left text-[#9273C8] mr-2"></i>
                                Live Activity Feed
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Recent pothole workspace activities
                            </p>
                        </div>

                        <span className="bg-purple-100 text-[#7958B5] text-xs font-semibold px-3 py-2 rounded-full">
                            {activities.length} Activities
                        </span>

                    </div>

                    <div className="space-y-3 max-h-80 overflow-y-auto">

                        {activities.length === 0 ? (

                            <div className="text-center py-12 text-gray-400">
                                <i className="fa-solid fa-clock text-3xl mb-3"></i>
                                <p className="text-sm">No activities yet.</p>
                                <p className="text-xs mt-1">New pothole updates will appear here.</p>
                            </div>

                        ) : (

                            activities.map((activity) => (

                                <div
                                    key={activity.id}
                                    className="flex gap-3 p-3 bg-purple-50/60 rounded-xl"
                                >

                                    <div className="w-10 h-10 shrink-0 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                                        <i className="fa-solid fa-bolt"></i>
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold text-gray-800">
                                            {activity.message || 'Pothole activity updated'}
                                        </p>

                                        <p className="text-xs text-gray-400 mt-1">
                                            {activity.potholeId || activity.action || 'Workspace activity'}
                                        </p>

                                        <p className="text-xs text-purple-500 mt-1">
                                            {activity.time instanceof Date && !isNaN(activity.time)
                                                ? activity.time.toLocaleString()
                                                : 'Recent activity'}
                                        </p>
                                    </div>

                                </div>

                            ))

                        )}

                    </div>

                </div>

                {/* NOTIFICATIONS */}
                <div className="bg-white border border-purple-100 rounded-2xl p-6 shadow-sm">

                    <div className="flex justify-between items-center mb-5">

                        <div>
                            <h2 className="text-xl font-bold text-gray-800">
                                <i className="fa-solid fa-bell text-[#9273C8] mr-2"></i>
                                Notifications
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Stay updated with workspace alerts
                            </p>
                        </div>

                        <span className="bg-pink-100 text-pink-600 text-xs font-semibold px-3 py-2 rounded-full">
                            {notifications.length} New
                        </span>

                    </div>

                    <div className="space-y-3 max-h-80 overflow-y-auto">

                        {notifications.length === 0 ? (

                            <div className="text-center py-12 text-gray-400">
                                <i className="fa-regular fa-bell-slash text-3xl mb-3"></i>
                                <p className="text-sm">No notifications yet.</p>
                            </div>

                        ) : (

                            notifications.map((notification) => (

                                <div
                                    key={notification.id}
                                    className="flex gap-3 p-3 bg-indigo-50/60 rounded-xl"
                                >

                                    <div className="w-10 h-10 shrink-0 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                                        <i className="fa-solid fa-bell"></i>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-700">
                                            {notification.text}
                                        </p>

                                        <p className="text-xs text-gray-400 mt-1">
                                            {notification.time.toLocaleTimeString()}
                                        </p>
                                    </div>

                                </div>

                            ))

                        )}

                    </div>

                </div>

            </div>

            {/* TEAM CHAT */}
            <div className="bg-white border border-purple-100 rounded-2xl p-6 shadow-sm mb-9">

                <div className="flex items-center justify-between mb-5">

                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            <i className="fa-solid fa-comments text-[#9273C8] mr-2"></i>
                            Workspace Chat
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Communicate with connected workspace members
                        </p>
                    </div>

                    <span className={`text-xs font-semibold px-3 py-2 rounded-full ${
                        socketConnected
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-600'
                    }`}>
                        {socketConnected ? 'Online' : 'Offline'}
                    </span>

                </div>

                <div className="bg-[#FAF8FD] rounded-xl p-4 h-64 overflow-y-auto space-y-3 mb-4">

                    {messages.length === 0 ? (

                        <div className="h-full flex flex-col justify-center items-center text-gray-400">
                            <i className="fa-regular fa-message text-3xl mb-3"></i>
                            <p className="text-sm">No messages yet.</p>
                            <p className="text-xs mt-1">Start a conversation with your team.</p>
                        </div>

                    ) : (

                        messages.map((msg) => (

                            <div
                                key={msg.id}
                                className="bg-white border border-purple-100 rounded-xl p-3 max-w-[85%]"
                            >

                                <p className="text-xs text-[#9273C8] font-bold mb-1">
                                    {msg.sender || msg.potholeId || 'Workspace Member'}
                                </p>

                                <p className="text-sm text-gray-700 break-words">
                                    {msg.message}
                                </p>

                            </div>

                        ))

                    )}

                </div>

                <form onSubmit={sendMessage} className="flex flex-col sm:flex-row gap-3">

                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 border border-purple-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200"
                    />

                    <button
                        type="submit"
                        disabled={!socketConnected || !message.trim()}
                        className="bg-[#9273C8] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#7958B5] transition disabled:opacity-50"
                    >
                        <i className="fa-solid fa-paper-plane mr-2"></i>
                        Send
                    </button>

                </form>

            </div>

            {/* QUICK ACTIONS HEADER */}
            <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-800">
                    Quick Actions
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                    Access your frequently used features
                </p>
            </div>

            {/* QUICK ACTION CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                {quickActions.map((action, index) => (

                    <Link
                        to={action.link}
                        key={index}
                        className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-purple-300 transition-all duration-300 group"
                    >

                        <div className={`w-14 h-14 rounded-2xl ${action.color} ${action.iconColor} flex items-center justify-center text-2xl mb-5`}>
                            {action.icon}
                        </div>

                        <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#7958B5] transition">
                            {action.title}
                        </h3>

                        <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                            {action.description}
                        </p>

                        <div className="flex items-center justify-between mt-6">
                            <span className="text-sm font-bold text-[#9273C8]">
                                {action.button}
                            </span>

                            <i className="fa-solid fa-arrow-right text-[#9273C8] group-hover:translate-x-2 transition-transform"></i>
                        </div>

                    </Link>

                ))}

            </div>

            {/* INFORMATION BANNER */}
            <div className="mt-9 bg-white border border-purple-100 rounded-2xl p-6 md:p-7 shadow-sm">

                <div className="flex items-start gap-4">

                    <div className="w-12 h-12 shrink-0 rounded-xl bg-purple-100 flex items-center justify-center text-2xl">
                        💜
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-800 text-lg">
                            Building Safer Roads with AI
                        </h3>

                        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                            PotholeSense AI helps identify road damage and organize reports to support better road maintenance and safer journeys.
                        </p>
                    </div>

                </div>

            </div>

            {/* FOOTER */}
            <div className="mt-8 text-center text-sm text-gray-400">
                PotholeSense AI | Intelligent Road Monitoring System
            </div>

        </div>

    );
}

export default Dashboard;
