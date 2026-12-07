
import React, { useState, useEffect } from "react";
import axios from "axios";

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
                 "http://localhost:5000/api/ai/ask",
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

        <div className="min-h-screen bg-slate-100 flex justify-center items-center p-4">

            <div className="w-full max-w-3xl h-[85vh] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">

                {/* Header */}

                <div className="bg-blue-600 text-white p-5">
                    <h2 className="text-xl font-bold">
                        🤖 Student AI Assistant
                    </h2>

                    <p className="text-sm text-blue-100">
                        Online | Ask me anything
                    </p>
                </div>

                {/* Chat Body */}

                <div className="flex-1 p-5 overflow-y-auto bg-slate-50">

                    {messages.length === 0 && (

                        <div className="h-full flex flex-col justify-center items-center text-center">

                            <div className="text-5xl mb-4">💬</div>

                            <h2 className="text-2xl font-bold text-slate-800">
                                Hello! Welcome 👋
                            </h2>

                            <p className="text-slate-500 mt-2">
                                I'm your AI Assistant.
                            </p>

                            <p className="text-slate-400 text-sm mt-1">
                                Ask me anything!
                            </p>

                        </div>
                    )}

                    <div className="flex flex-col gap-4">

                        {messages.map((msg, index) => (

                            <div
                                key={index}
                                className={`flex ${
                                    msg.sender === "user"
                                    ? "justify-end"
                                    : "justify-start"
                                }`}
                            >

                                <div
                                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap break-words ${
                                        msg.sender === "user"
                                        ? "bg-blue-600 text-white rounded-br-none"
                                        : "bg-white text-slate-800 shadow border rounded-bl-none"
                                    }`}
                                >
                                    {msg.text}
                                </div>

                            </div>

                        ))}

                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-white px-4 py-3 rounded-xl shadow text-slate-500">
                                    AI is typing...
                                </div>
                            </div>
                        )}

                    </div>

                </div>

                {/* Input */}

                <div className="p-4 bg-white border-t flex gap-3">

                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") sendMessage();
                        }}
                        placeholder="Type your message..."
                        className="flex-1 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        onClick={sendMessage}
                        disabled={loading || !message.trim()}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50"
                    >
                        Send ➤
                    </button>

                </div>

            </div>

        </div>
    );
};

export default Chatbot;
