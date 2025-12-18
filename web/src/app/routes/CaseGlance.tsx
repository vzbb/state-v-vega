
import { Link } from "react-router-dom";
import { ArrowRight, AlertTriangle, FileText, Gavel, Cpu } from "lucide-react";
import { useRef, useEffect } from "react";

export function CaseGlance() {
    const heroRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!heroRef.current) return;
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            const x = (clientX / innerWidth - 0.5) * 20; // Max rotation deg
            const y = (clientY / innerHeight - 0.5) * 20;

            heroRef.current.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`;
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="flex flex-col" style={{ gap: "var(--space-16)" }}>
            {/* Hero Section */}
            <section ref={heroRef} style={{
                maxWidth: "var(--max-width-text)",
                padding: "var(--space-8)",
                position: "relative",
                transition: "transform 0.1s ease-out" // Item 48
            }} className="animate-enter-3d">

                {/* Decorative Background Elements */}
                <div style={{
                    position: "absolute",
                    top: "-20%",
                    right: "-20%",
                    width: "400px",
                    height: "400px",
                    background: "radial-gradient(circle, var(--color-neon-cyan-20) 0%, transparent 70%)",
                    filter: "blur(50px)",
                    zIndex: -1
                }} className="animate-float-slow blend-overlay" />

                <div style={{
                    display: "inline-block",
                    padding: "var(--space-2) var(--space-4)",
                    backgroundColor: "rgba(239, 68, 68, 0.1)",
                    color: "var(--color-neon-magenta)",
                    borderRadius: "9999px",
                    marginBottom: "var(--space-6)",
                    border: "1px solid var(--color-neon-magenta-50)",
                    boxShadow: "0 0 15px var(--color-neon-magenta-20)"
                }} className="animate-pulse-magenta text-overline">
                    System Failure Detected
                </div>

                <h1 style={{
                    fontSize: "4rem",
                    lineHeight: "1.1",
                    marginBottom: "var(--space-6)",
                    fontFamily: "var(--font-mono)",
                    letterSpacing: "-0.05em"
                }}>
                    <span style={{ color: "var(--text-primary)", textShadow: "0 0 20px rgba(255,255,255,0.3)" }}>JUSTICE DENIED</span> <br />
                    <span className="animate-gradient-text" style={{
                        WebkitTextStroke: "1px var(--color-neon-cyan)",
                        textShadow: "0 0 10px var(--color-neon-cyan-50)"
                    }}>STATE v. VEGA<span className="animate-blink">_</span></span>
                </h1>

                <p className="text-lg" style={{
                    color: "var(--text-secondary)",
                    marginBottom: "var(--space-8)",
                    borderLeft: "2px solid var(--color-neon-cyan)",
                    paddingLeft: "var(--space-4)",
                    background: "linear-gradient(90deg, rgba(0,243,255,0.05) 0%, transparent 100%)"
                }}>
                    A triple-amputee hostage prosecuted while his trafficker walked free.
                    The system ignored <strong style={{ color: "var(--text-primary)" }}>duress</strong>, <strong style={{ color: "var(--text-primary)" }}>medical reality</strong>, and <strong style={{ color: "var(--text-primary)" }}>basic fairness</strong>.
                    Michael Vega now faces prison—a likely death sentence.
                </p>

                <div className="flex" style={{ gap: "var(--space-4)" }}>
                    <Link to="/story" className="button-primary animate-float-medium" style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "var(--space-2)",
                        backgroundColor: "rgba(0, 243, 255, 0.1)",
                        color: "var(--color-neon-cyan)",
                        padding: "var(--space-4) var(--space-8)",
                        borderRadius: "4px",
                        fontWeight: 600,
                        border: "1px solid var(--color-neon-cyan)",
                        boxShadow: "0 0 15px var(--color-neon-cyan-20)",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        transition: "all var(--transition-fast)"
                    }}>
                        Enter The Simulation <ArrowRight size={18} />
                    </Link>
                    <Link to="/evidence" style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "var(--space-2)",
                        padding: "var(--space-4) var(--space-8)",
                        fontWeight: 600,
                        border: "1px solid var(--border-prominent)",
                        borderRadius: "4px",
                        color: "var(--text-secondary)",
                        background: "var(--bg-card)",
                        backdropFilter: "blur(4px)"
                    }}>
                        <FileText size={18} /> Review Data
                    </Link>
                </div>
            </section>

            {/* Key Facts Grid */}
            <section>
                <div className="grid" style={{
                    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                    gap: "var(--space-6)"
                }}>
                    <GlassCard
                        icon={<AlertTriangle size={24} style={{ color: "var(--color-neon-magenta)" }} />}
                        title="Hostage under Duress"
                        text="Vega was held at gunpoint by a known trafficker. Police reports confirm he was threatened with death if he didn't comply."
                    />
                    <GlassCard
                        icon={<Gavel size={24} style={{ color: "var(--color-neon-cyan)" }} />}
                        title="Selective Prosecution"
                        text='The primary aggressor, "Ed Becker", was released immediately. Vega, the disabled driver, was charged with everything.'
                    />
                    <GlassCard
                        icon={<Cpu size={24} style={{ color: "#ffffff" }} />}
                        title="Catastrophic Risk"
                        text="As a triple amputee with failing hardware, prison conditions would likely be fatal. The system has repeatedly ignored documented medical evidence."
                    />
                </div>
            </section>
        </div>
    );
}

function GlassCard({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) {
    return (
        <div style={{
            backgroundColor: "var(--bg-card)",
            padding: "var(--space-8)",
            borderRadius: "12px",
            border: "var(--glass-border)",
            backdropFilter: "var(--glass-blur)",
            boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
            transition: "all var(--transition-smooth)"
        }} className="hover:border-neon-cyan group">
            <div style={{
                marginBottom: "var(--space-4)",
                padding: "var(--space-3)",
                background: "rgba(255,255,255,0.05)",
                display: "inline-block",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.1)"
            }}>
                {icon}
            </div>
            <h3 style={{
                fontSize: "1.25rem",
                marginBottom: "var(--space-2)",
                color: "var(--text-primary)",
                fontFamily: "var(--font-mono)"
            }}>{title}</h3>
            <p className="text-sm" style={{ color: "var(--text-secondary)", lineHeight: "1.6" }}>
                {text}
            </p>
        </div>
    );
}
