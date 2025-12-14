export function StoryMode() {
    return (
        <div className="flex flex-col" style={{ gap: "var(--space-16)", maxWidth: "800px", marginInline: "auto" }}>
            <section className="text-center">
                <h1 style={{ fontSize: "3rem", marginBottom: "var(--space-4)" }}>The Night Everything Changed</h1>
                <p className="text-lg" style={{ color: "var(--color-slate-300)" }}>
                    A narrative account of how a disabled man became a hostage, and then a scapegoat.
                </p>
            </section>

            {/* Chapter 1 */}
            <Chapter
                title="Chapter 1: The Setup"
                content="Michael Vega, a triple amputee, was contacted by an acquaintance 'Ed Becker' (Foster) under the pretense of a simple ride. He did not know Becker was armed or involved in trafficking."
            />

            {/* Chapter 2 */}
            <Chapter
                title="Chapter 2: The Duress"
                content="Once in the car, Becker revealed his weapon. When Vega tried to refuse, Becker threatened his life. 'You drive, or you die.' Vega, physically unable to fight back, had no choice."
            />

            {/* Chapter 3 */}
            <Chapter
                title="Chapter 3: The Aftermath"
                content="When police intervened, they found the drugs and the gun. Becker, the career criminal, was released. Vega, the man with no hands to hold a gun, was charged with possession and trafficking."
            />

            <section style={{ textAlign: "center", padding: "var(--space-8)", border: "1px solid var(--border-subtle)", borderRadius: "8px", backgroundColor: "var(--bg-card)" }}>
                <p className="text-lg">This interactive full story is under construction.</p>
            </section>
        </div>
    );
}

function Chapter({ title, content }: { title: string, content: string }) {
    return (
        <section>
            <h2 style={{ fontSize: "2rem", marginBottom: "var(--space-4)", color: "var(--color-brand-blue)" }}>{title}</h2>
            <p className="narrative-text" style={{ fontSize: "1.125rem", lineHeight: "1.8" }}>
                {content}
            </p>
        </section>
    );
}
