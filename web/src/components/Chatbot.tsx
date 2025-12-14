
import { Send } from "lucide-react";
import { useState } from "react";

export function Chatbot() {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<{ id: number, isUser: boolean, text: string }[]>([
        { id: 0, isUser: false, text: "I can answer questions based on the official case documents. What would you like to know?" }
    ]);
    const [isLoading, setIsLoading] = useState(false);

    const handleSendMessage = async (e: any) => {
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
        } catch (error) {
            const errorMessage = { id: Date.now(), text: "I'm having trouble connecting to the case files right now. Please try again.", isUser: false };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "350px",
            height: "500px",
            backgroundColor: "var(--bg-card)",
            borderRadius: "12px",
            border: "1px solid var(--border-subtle)",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
            zIndex: 50
        }}>
            <div style={{
                padding: "var(--space-4)",
                borderBottom: "1px solid var(--border-subtle)",
                fontWeight: 600,
                backgroundColor: "var(--color-brand-blue)",
                color: "white",
                borderTopLeftRadius: "12px",
                borderTopRightRadius: "12px"
            }}>
                Case Assistant (Beta)
            </div>

            <div style={{ flex: 1, padding: "var(--space-4)", overflowY: "auto", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                {messages.map((msg, idx) => (
                    <div key={idx} style={{
                        alignSelf: msg.isUser ? "flex-end" : "flex-start",
                        backgroundColor: msg.isUser ? "var(--color-brand-blue)" : "var(--color-slate-800)",
                        color: msg.isUser ? "white" : "var(--text-primary)",
                        padding: "8px 12px",
                        borderRadius: "12px",
                        maxWidth: "80%",
                        fontSize: "0.875rem"
                    }}>
                        {msg.text}
                    </div>
                ))}
            </div>

            <div style={{ padding: "var(--space-3)", borderTop: "1px solid var(--border-subtle)", display: "flex", gap: "var(--space-2)" }}>
                <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Ask a question..."
                    onKeyDown={e => e.key === "Enter" && handleSendMessage(e)}
                    style={{
                        flex: 1,
                        backgroundColor: "var(--bg-app)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "20px",
                        padding: "8px 12px",
                        color: "var(--text-primary)",
                        outline: "none"
                    }}
                />
                <button onClick={handleSendMessage} style={{
                    backgroundColor: "transparent",
                    border: "none",
                    color: "var(--color-brand-blue)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center"
                }}>
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
}
