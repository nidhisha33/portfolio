import React, { useState, useEffect, useRef } from "react";
import { HfInference } from "@huggingface/inference";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "../FloatingAiChat.css";

const SYSTEM_PROMPT = `You are Nidhi's Virtual Assistant.
Style: Friendly, creative, and professional ancd talk in 2 or 3 lines at most dont overtype and fallback text is "Dont talk too much".
Role: Answer questions about Nidhi's art, designs, and internship at Xtown.
Context: Nidhi is a BFA student and Digital Visual Artist specializing in 3D (Blender), UI/UX (Figma), and Motion Design.She is looking for a job curently.She likes to eat and sleep. Likes to paint and spending time with art cretaion. she likes more practical works rather than studying theories very fast learner and focus too much.`;

const HF_API_TOKEN = import.meta.env.VITE_HF_API_TOKEN;

export default function FloatingAiChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "assistant", content: "Hello! I'm Nidhi's Virtual Assistant. Ask me anything about her work!" }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { role: "user", content: input };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        try {
            let responseContent = "I need an API key to function correctly! Please add VITE_HF_API_TOKEN to .env.";

            if (HF_API_TOKEN) {
                const hf = new HfInference(HF_API_TOKEN);
                const response = await hf.chatCompletion({
                    model: "Qwen/Qwen2.5-72B-Instruct",
                    messages: [
                        { role: "system", content: SYSTEM_PROMPT },
                        ...messages,
                        userMsg
                    ],
                    max_tokens: 300,
                });
                responseContent = response.choices[0].message.content;
            } else {
                await new Promise(r => setTimeout(r, 1000));
                responseContent = "Access restricted. Protocol missing (API Key). But I can tell you the UI looks great!";
            }

            setMessages((prev) => [...prev, { role: "assistant", content: responseContent }]);

        } catch (error) {
            console.error(error);
            setMessages((prev) => [...prev, { role: "assistant", content: "System malfunction. Please try again." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="chat-toggle-btn"
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="chat-window"
                    >
                        {/* Header */}
                        <div className="chat-header">
                            <Bot className="bot-icon" />
                            <h3 className="chat-title font-display">NIDHI VIRTUAL ASSISTANT</h3>
                        </div>

                        {/* Messages */}
                        <div className="chat-messages">
                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`message-row ${msg.role === "user" ? "user-row" : "bot-row"}`}
                                >
                                    <div className={`avatar ${msg.role === "user" ? "user-avatar" : "bot-avatar"}`}>
                                        {msg.role === "user" ? <User size={16} /> : <Bot size={16} className="bot-icon" />}
                                    </div>
                                    <div className={`message-bubble ${msg.role === "user" ? "user-bubble" : "bot-bubble"}`}>
                                        {msg.content}
                                    </div>
                                </div>
                            ))}
                            {loading && (
                                <div className="message-row bot-row">
                                    <div className="avatar bot-avatar"><Bot size={16} className="bot-icon" /></div>
                                    <div className="message-bubble bot-bubble italic">Thinking...</div>
                                </div>
                            )}
                            <div ref={scrollRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSend} className="chat-input-area">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask something..."
                                className="chat-input"
                            />
                            <button
                                type="submit"
                                disabled={loading}
                                className="chat-send-btn"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
