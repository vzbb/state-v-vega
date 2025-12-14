import { Outlet, Link } from "react-router-dom";
import "../styles/globals.css";
import { Chatbot } from "../components/Chatbot";

export function RootLayout() {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="container" style={{ paddingBlock: "var(--space-4)", borderBottom: "1px solid var(--border-subtle)" }}>
                <nav className="flex items-center justify-between">
                    <Link to="/" style={{ fontWeight: 700, color: "var(--text-primary)", fontSize: "1.125rem" }}>
                        State v. Vega
                    </Link>
                    <div className="flex" style={{ gap: "var(--space-4)" }}>
                        <Link to="/story">The Story</Link>
                        <Link to="/timeline">Timeline</Link>
                        <Link to="/evidence">Evidence</Link>
                        <Link to="/injustice">Injustice</Link>
                        <Link to="/medical" style={{ color: "var(--color-accent-red)" }}>Medical</Link>
                    </div>
                </nav>
            </header>

            <main className="container" style={{ flex: 1, paddingBlock: "var(--space-8)" }}>
                <Outlet />
            </main>

            <footer className="container" style={{ paddingBlock: "var(--space-8)", borderTop: "1px solid var(--border-subtle)", marginTop: "auto" }}>
                <p className="text-sm text-muted">Thinking & Antigravity</p>
            </footer>
            <Chatbot />
        </div>
    );
}
