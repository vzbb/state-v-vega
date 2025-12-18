import { Outlet, NavLink, useLocation } from "react-router-dom"; // Changed Link to NavLink
import "../styles/globals.css";
import { Chatbot } from "../components/Chatbot";
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export function RootLayout() {
    const location = useLocation();

    return (
        <div className="min-h-screen flex flex-col">
            <header className="container sticky top-0 z-50 animate-enter-3d" style={{
                paddingBlock: "var(--space-4)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                backgroundColor: "rgba(5, 5, 8, 0.85)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                marginTop: "var(--space-4)",
                borderRadius: "12px"
            }}>
                <nav className="flex items-center justify-between">
                    <NavLink to="/" style={{
                        fontWeight: 800,
                        color: "var(--text-primary)",
                        fontSize: "1.25rem",
                        fontFamily: "var(--font-mono)",
                        letterSpacing: "-0.02em",
                        position: "relative",
                        display: "inline-block",
                        textTransform: "uppercase"
                    }}>
                        STATE v. VEGA
                    </NavLink>
                    <div className="flex" style={{ gap: "var(--space-6)" }}>
                        {/* Clean minimal nav */}
                        {["Story", "Timeline", "Evidence", "Injustice", "Medical"].map((item) => (
                            <NavLink
                                key={item}
                                to={item === "Story" ? "/story" : `/${item.toLowerCase()}`}
                                className={({ isActive }) =>
                                    `nav-link uppercase tracking-widest text-xs font-bold transition-colors duration-200 ${isActive ? "text-neon-cyan" : "text-secondary"}`
                                }
                                style={({ isActive }) => ({
                                    color: isActive ? (item === "Medical" ? "var(--color-neon-magenta)" : "var(--color-neon-cyan)") : "var(--text-secondary)",
                                    opacity: isActive ? 1 : 0.7
                                })}
                            >
                                {item}
                            </NavLink>
                        ))}
                    </div>
                </nav>
            </header>

            <main className="container" style={{ flex: 1, paddingBlock: "var(--space-8)", position: "relative" }}>
                <div key={location.pathname} className="page-transition">
                    <Outlet />
                </div>
            </main>

            <BackToTop />

            <footer className="container" style={{
                paddingBlock: "var(--space-8)",
                marginTop: "auto",
                borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                display: "flex",
                justifyContent: "center"
            }}>
                <p className="text-xs text-center opacity-40 font-mono tracking-wider">
                    CASE_FILE_ID: 2024-SV-VEGA // CONFIDENTIAL
                </p>
            </footer>
            <Chatbot />
        </div>
    );
}

function BackToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    if (!isVisible) return null;

    return (
        <button
            onClick={scrollToTop}
            style={{
                position: "fixed",
                bottom: "30px",
                left: "30px",
                padding: "12px",
                borderRadius: "50%",
                backgroundColor: "var(--color-neon-cyan)",
                color: "var(--bg-app)",
                border: "none",
                cursor: "pointer",
                zIndex: 40,
                boxShadow: "0 0 20px var(--color-neon-cyan-50)",
            }}
            className="animate-enter-3d hover:scale-110 transition-transform"
        >
            <ArrowUp size={24} />
        </button>
    );
}
