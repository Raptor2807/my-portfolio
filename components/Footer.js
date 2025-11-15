// components/Footer.js
export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "3rem",
        padding: "1.5rem 2rem",
        borderTop: "1px solid #e5e5e5",
        fontSize: "0.9rem",
        textAlign: "center",
        color: "#666",
      }}
    >
      © {new Date().getFullYear()} Raj Sheth · Cybersecurity Portfolio
    </footer>
  );
}
