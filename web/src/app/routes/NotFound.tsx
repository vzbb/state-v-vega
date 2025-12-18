
import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

export function NotFound() {
    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "60vh",
            textAlign: "center",
            gap: "var(--space-6)"
        }} className="animate-enter-3d">
            <div style={{
                background: "rgba(239, 68, 68, 0.1)",
                padding: "var(--space-6)",
                borderRadius: "50%",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                boxShadow: "0 0 30px rgba(239, 68, 68, 0.1)"
            }}>
                <AlertTriangle size={64} className="text-red-500 animate-pulse" />
            </div>

            <h1 style={{
                fontSize: "4rem",
                fontFamily: "var(--font-mono)",
                color: "var(--text-primary)",
                lineHeight: 1,
                textShadow: "0 0 20px rgba(239, 68, 68, 0.3)"
            }}>
                SYSTEM ERROR <span className="text-red-500">404</span>
            </h1>

            <p className="text-xl max-w-lg" style={{ color: "var(--text-secondary)" }}>
                The requested file has been redacted or deleted from the record.
                <br />
                <span className="text-sm font-mono mt-2 block opacity-70">ERROR_CODE: DATA_CORRUPTION</span>
            </p>

            <Link to="/" className="button-primary" style={{
                marginTop: "var(--space-4)",
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-2)",
                backgroundColor: "rgba(239, 68, 68, 0.1)",
                color: "#fca5a5",
                padding: "12px 24px",
                borderRadius: "8px",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontWeight: 600,
                transition: "all 0.2s"
            }}>
                Return to Dashboard
            </Link>
        </div>
    );
}
