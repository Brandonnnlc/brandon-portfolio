import Link from "next/link";

export default function NotFound() {
    return (
        <main
            style={{
                minHeight: "100svh",
                display: "grid",
                placeItems: "center",
                padding: "var(--gutter)",
                textAlign: "center",
            }}
        >
            <div>
                <p style={{ fontFamily: "var(--font-geist-mono)", color: "var(--muted)", margin: 0 }}>
                    404
                </p>
                <h1 style={{ fontSize: "clamp(2rem, 6vw, 4rem)", margin: "0.5rem 0 1.5rem" }}>
                    Page not found
                </h1>
                <Link href="/" style={{ color: "var(--blue)" }}>
                    ← Back to home
                </Link>
            </div>
        </main>
    );
}
