
import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL =
    import.meta.env.VITE_API_URL || "https://pulsework-ai-j5sx.onrender.com";

const Chatbot = () => {

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        console.log("Chatbot opened");
    }, []);

    const sendMessage = async () => {

        if (!message.trim() || loading) return;

        const userMessage = message.trim();

        setMessages(prev => [
            ...prev,
            {
                sender: "user",
                text: userMessage
            }
        ]);

        setMessage("");
        setLoading(true);

        try {

            const response = await axios.post(
                `${API_BASE_URL}/api/ai/ask`,
                {
                    question: userMessage
                }
            );

            setMessages(prev => [
                ...prev,
                {
                    sender: "bot",
                    text: response.data.answer
                }
            ]);

        } catch (error) {

            console.log(error);

            setMessages(prev => [
                ...prev,
                {
                    sender: "bot",
                    text: "Something went wrong. Please try again!"
                }
            ]);

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="min-h-screen bg-[#F8F7FF] flex justify-center items-center p-4 md:p-6">

            <div className="w-full max-w-4xl h-[85vh] bg-white rounded-2xl shadow-lg border border-purple-100 flex flex-col overflow-hidden">

                {/* Header */}

                <div className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white p-5 md:p-6">

                    <div className="flex items-center gap-4">

                        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                            <i className="fa-solid fa-robot text-2xl"></i>
                        </div>

                        <div>
                            <h2 className="text-xl font-bold">
                                PotholeSense AI Assistant
                            </h2>

                            <p className="text-sm text-purple-100 mt-1">
                                <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                                Online | Ask me anything
                            </p>
                        </div>

                    </div>

                </div>

                {/* Chat Body */}

                <div className="flex-1 p-4 md:p-6 overflow-y-auto bg-[#FBFAFF]">

                    {messages.length === 0 && (

                        <div className="h-full flex flex-col justify-center items-center text-center">

                            <div className="w-20 h-20 rounded-2xl bg-purple-100 flex justify-center items-center mb-5">
                                <i className="fa-solid fa-comments text-4xl text-purple-600"></i>
                            </div>

                            <h2 className="text-2xl font-bold text-gray-800">
                                Hello! Welcome 👋
                            </h2>

                            <p className="text-gray-500 mt-2">
                                I'm your PotholeSense AI Assistant.
                            </p>

                            <p className="text-gray-400 text-sm mt-2">
                                Ask me anything about pothole detection!
                            </p>

                        </div>
                    )}

                    <div className="flex flex-col gap-5">

                        {messages.map((msg, index) => (

                            <div
                                key={index}
                                className={`flex items-end gap-2 ${
                                    msg.sender === "user"
                                    ? "justify-end"
                                    : "justify-start"
                                }`}
                            >

                                {msg.sender === "bot" && (
                                    <div className="w-9 h-9 shrink-0 rounded-xl bg-purple-100 flex items-center justify-center">
                                        <i className="fa-solid fa-robot text-purple-600"></i>
                                    </div>
                                )}

                                <div
                                    className={`max-w-[85%] md:max-w-[75%] px-5 py-3 rounded-2xl text-sm leading-7 whitespace-pre-wrap break-words ${
                                        msg.sender === "user"
                                        ? "bg-purple-600 text-white rounded-br-none"
                                        : "bg-white text-gray-700 shadow-sm border border-purple-100 rounded-bl-none"
                                    }`}
                                >
                                    {msg.text}
                                </div>

                                {msg.sender === "user" && (
                                    <div className="w-9 h-9 shrink-0 rounded-xl bg-indigo-100 flex items-center justify-center">
                                        <i className="fa-solid fa-user text-indigo-600"></i>
                                    </div>
                                )}

                            </div>

                        ))}

                        {loading && (
                            <div className="flex justify-start items-end gap-2">

                                <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center">
                                    <i className="fa-solid fa-robot text-purple-600"></i>
                                </div>

                                <div className="bg-white px-5 py-3 rounded-2xl rounded-bl-none shadow-sm border border-purple-100 text-purple-600 text-sm">
                                    <i className="fa-solid fa-circle-notch fa-spin mr-2"></i>
                                    AI is typing...
                                </div>

                            </div>
                        )}

                    </div>

                </div>

                {/* Input */}

                <div className="p-4 md:p-5 bg-white border-t border-purple-100">

                    <div className="flex gap-3 items-center">

                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") sendMessage();
                            }}
                            placeholder="Ask something about pothole detection..."
                            className="flex-1 min-w-0 border border-purple-200 bg-[#FBFAFF] rounded-xl px-4 py-3 outline-none text-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition"
                        />

                        <button
                            onClick={sendMessage}
                            disabled={loading || !message.trim()}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-5 md:px-7 py-3 rounded-xl font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <span className="hidden sm:inline">Send</span>
                            <i className="fa-solid fa-paper-plane"></i>
                        </button>

                    </div>

                    <p className="text-center text-xs text-gray-400 mt-3">
                        Powered by PotholeSense AI
                    </p>

                </div>

            </div>

        </div>
    );
};

export default Chatbot;
