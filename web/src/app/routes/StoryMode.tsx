// import { motion } from "framer-motion"; // Removed to fix build error

export function StoryMode() {
    return (
        <div className="flex flex-col" style={{ gap: "var(--space-16)", maxWidth: "800px", marginInline: "auto" }}>
            <section className="text-center animate-enter-3d">
                <h1 className="animate-glitch" style={{
                    fontSize: "3.5rem",
                    marginBottom: "var(--space-6)",
                    lineHeight: 1.1,
                    textShadow: "0 0 20px var(--color-neon-cyan-50)"
                }}>
                    THE NIGHT EVERYTHING CHANGED
                </h1>
                <p className="text-xl" style={{ color: "var(--color-slate-300)", maxWidth: "60ch", marginInline: "auto" }}>
                    A disabled man. A calculated setup. A system that failed to look deeper.
                </p>
            </section>

            {/* Chapter 1 */}
            <Chapter
                number="01"
                title="THE LURE"
                content="Michael Vega, a triple amputee who lost his limbs to cancer, was contacted by an acquaintance he knew only as 'Ed Becker'. The offer was simple: a ride. But 'Ed Becker' was a ghost—a false identity worn by Christopher Foster, a fugitive on the run. Vega entered the vehicle believing he was with a friend. He did not know he was stepping into a trap."
            />

            {/* Chapter 2 */}
            <Chapter
                number="02"
                title="THE DURESS"
                content="The trap sprung the moment the door closed. Foster revealed a weapon. The atmosphere shifted from casual to lethal. 'You drive, or you die.' For a man with no hands to fight back and no legs to run, the threat wasn't just coercion—it was a death sentence. Foster violently ejected Vega's walker from the vehicle, stripping him of his only mobility. 'If I can't run, neither will you,' he sneered."
            />

            {/* Chapter 3 */}
            <Chapter
                number="03"
                title="THE INTERVENTION"
                content="Blue lights flashed. The stop should have been safe. Police surrounded the vehicle. They found the drugs. They found the gun. They found a fugitive lying about his name. But instead of seeing the terrifying reality—a disabled hostage under armed duress—the authorities saw what they wanted to see. They saw a convenient suspect."
            />

            {/* Chapter 4 */}
            <Chapter
                number="04"
                title="THE SYSTEM FAILURE"
                content="Despite BOLOs, despite viral videos identifying Foster, despite common sense, the police accepted the 'Ed Becker' lie. They released the armed career criminal back onto the streets. He would go on to cause the overdose death of Stacy Percival just weeks later. The system didn't just fail to catch a criminal; it actively unleashed him."
            />

            {/* Chapter 5 */}
            <Chapter
                number="05"
                title="THE SCAPEGOAT"
                content="With Foster gone and the confidential informant protected, the system turned its gaze on the only person left: Michael Vega. The victim became the defendant. Charged with the crimes of the man who held him hostage, Vega now faces a prison sentence that, given his medical condition, is tantamount to an execution. The State v. Vega is not a prosecution; it is a persecution."
            />

            <section style={{
                textAlign: "center",
                padding: "var(--space-12)",
                border: "1px solid var(--color-neon-magenta)",
                borderRadius: "16px",
                backgroundColor: "rgba(255, 0, 255, 0.05)",
                marginTop: "var(--space-8)"
            }} className="glass-panel">
                <p className="text-2xl font-bold text-neon-magenta animate-pulse">JUSTICE DEMANDS A VERDICT</p>
            </section>
        </div>
    );
}

function Chapter({ number, title, content }: { number: string, title: string, content: string }) {
    return (
        <section className="glass-panel" style={{
            padding: "var(--space-8)",
            borderRadius: "16px",
            borderLeft: "4px solid var(--color-neon-cyan)",
            position: "relative",
            overflow: "hidden"
        }}>
            <div style={{
                position: "absolute",
                top: "-20px",
                right: "-20px",
                fontSize: "8rem",
                fontWeight: 900,
                color: "rgba(255, 255, 255, 0.03)",
                pointerEvents: "none",
                fontFamily: "var(--font-mono)"
            }}>
                {number}
            </div>
            <h2 style={{
                fontSize: "2rem",
                marginBottom: "var(--space-4)",
                color: "var(--text-neon)",
                fontFamily: "var(--font-mono)",
                letterSpacing: "-0.05em"
            }}>
                <span className="text-neon-cyan mr-4">//</span>{title}
            </h2>
            <p className="narrative-text" style={{
                fontSize: "1.125rem",
                lineHeight: "1.8",
                color: "var(--text-secondary)"
            }}>
                {content}
            </p>
        </section>
    );
}
