// components/Navbar.js
import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        borderBottom: "1px solid #e5e5e5",
        position: "sticky",
        top: 0,
        backgroundColor: "#ffffff",
        zIndex: 10,
      }}
    >
      <Link href="/" style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
        Raj Sheth
      </Link>
      <div style={{ display: "flex", gap: "1rem" }}>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
