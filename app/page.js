// app/page.js
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section style={{ marginBottom: "3rem" }}>
        <p style={{ fontSize: "0.95rem", color: "#6b7280" }}>Hello, I am</p>
        <h1 style={{ fontSize: "2.5rem", margin: "0.2rem 0" }}>Raj Sheth</h1>
        <h2 style={{ fontSize: "1.4rem", fontWeight: "normal", color: "#4b5563" }}>
          M.Sc. Cybersecurity Student · Offensive Security & Network Defense
        </h2>
        <p style={{ marginTop: "1rem", maxWidth: "640px", lineHeight: 1.6 }}>
          I focus on network and web application security, penetration testing labs,
          and building secure systems. This portfolio showcases selected projects,
          labs, and write-ups from my cybersecurity journey.
        </p>
        <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
          <Link
            href="/projects"
            style={{
              padding: "0.7rem 1.4rem",
              backgroundColor: "#111827",
              color: "#ffffff",
              borderRadius: "0.375rem",
              textDecoration: "none",
            }}
          >
            View Projects
          </Link>
          <Link
            href="/about"
            style={{
              padding: "0.7rem 1.4rem",
              border: "1px solid #111827",
              borderRadius: "0.375rem",
              textDecoration: "none",
            }}
          >
            About Me
          </Link>
        </div>
      </section>

      <section>
        <h3 style={{ fontSize: "1.3rem", marginBottom: "0.75rem" }}>Focus Areas</h3>
        <ul style={{ lineHeight: 1.8 }}>
          <li>Network scanning & enumeration (Nmap, Masscan)</li>
          <li>Exploitation using Metasploit Framework</li>
          <li>Web application security & file upload exploitation</li>
          <li>Linux, Bash, and basic Python scripting for security</li>
          <li>Hands-on labs (INE, CTFs) and methodical documentation</li>
        </ul>
      </section>
    </main>
  );
}
