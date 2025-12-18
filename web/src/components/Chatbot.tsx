
import { Send, MessageSquare } from "lucide-react";
import { useState } from "react";

export function Chatbot() {
    const [input, setInput] = useState("");
    const [isMinimized, setIsMinimized] = useState(true);
    const [messages, setMessages] = useState<{ id: number, isUser: boolean, text: string }[]>([
        { id: 0, isUser: false, text: "I can answer questions based on the official case documents. What would you like to know?" }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = async (e?: any) => {
        if (e) e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = { id: Date.now(), text: input, isUser: true };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch("http://localhost:3000/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: input,
                    history: messages.map(msg => ({ role: msg.isUser ? "user" : "assistant", content: msg.text }))
                }),
            });

            if (!response.ok) throw new Error("Backend error");

            const data = await response.json();
            const botMessage = { id: Date.now(), text: data.response, isUser: false };
            setMessages((prev) => [...prev, botMessage]);
        } catch (err: unknown) {
            const errorMessageText = err instanceof Error ? `[SYSTEM ERROR]: ${err.message}` : "I'm having trouble connecting to the case files right now. Please try again.";
            const errorMessage = { id: Date.now(), text: errorMessageText, isUser: false };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
            setIsTyping(false); // Stop typing indicator
        }
    };

    return (
        <div style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "350px",
            height: isMinimized ? "60px" : "500px",
            backgroundColor: "rgba(3, 3, 5, 0.85)",
            backdropFilter: "blur(20px)",
            borderRadius: "16px",
            border: "var(--glass-border)",
            boxShadow: "var(--shadow-glass-depth)",
            display: "flex",
            flexDirection: "column",
            zIndex: 50,
            overflow: "hidden",
            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
        }}>
            {/* Header */}
            <div
                onClick={() => setIsMinimized(!isMinimized)}
                className="group"
                style={{
                    padding: "var(--space-4)",
                    borderBottom: isMinimized ? "none" : "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    background: "rgba(255,255,255,0.02)"
                }}
            >
                <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div
                            className="w-3 h-3 rounded-full bg-yellow-500/50 hover:bg-yellow-400 transition-colors"
                            onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }}
                            title={isMinimized ? "Expand" : "Minimize"}
                        />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                    <span className="font-mono text-sm tracking-wider text-neon-cyan group-hover:animate-glitch"> {/* Item 43 */}
                        CASE_ASSISTANT v2.0
                    </span>
                </div>
                <MessageSquare size={18} className="text-white/50" />
            </div>

            {/* Messages */}
            <div style={{
                flex: 1,
                padding: "var(--space-4)",
                overflowY: "auto",
                display: isMinimized ? "none" : "flex",
                flexDirection: "column",
                gap: "var(--space-4)"
            }}>
                {messages.map((msg, idx) => (
                    <div key={idx} style={{
                        alignSelf: msg.isUser ? "flex-end" : "flex-start",
                        maxWidth: "85%",
                        padding: "12px 16px",
                        borderRadius: "12px",
                        backgroundColor: msg.isUser ? "rgba(0, 243, 255, 0.1)" : "rgba(255, 255, 255, 0.05)",
                        border: msg.isUser ? "1px solid var(--color-neon-cyan-20)" : "1px solid rgba(255,255,255,0.1)",
                        color: msg.isUser ? "var(--color-neon-cyan)" : "var(--text-primary)",
                        fontSize: "0.9rem",
                        lineHeight: "1.5"
                    }}>
                        {msg.text}
                    </div>
                ))}

                {/* Item 42: Typing Indicator */}
                {isTyping && (
                    <div style={{
                        alignSelf: "flex-start",
                        padding: "12px 16px",
                        borderRadius: "12px",
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        display: "flex",
                        gap: "4px",
                        alignItems: "center"
                    }}>
                        <span className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                )}
            </div>

            {/* Input */}
            <div style={{
                padding: "var(--space-4)",
                borderTop: "1px solid rgba(255,255,255,0.1)",
                display: isMinimized ? "none" : "flex",
                gap: "var(--space-2)"
            }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Query case files..."
                    style={{
                        flex: 1,
                        background: "rgba(0,0,0,0.3)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px",
                        padding: "8px 12px",
                        color: "white",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.85rem"
                    }}
                    className="focus:outline-none focus:border-neon-cyan transition-colors"
                />
                <button
                    onClick={handleSend}
                    className="p-2 rounded-lg bg-neon-cyan/10 hover:bg-neon-cyan/20 text-neon-cyan transition-colors"
                >
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
}
