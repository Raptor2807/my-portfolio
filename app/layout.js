// app/layout.js
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Raj Sheth | Cybersecurity Portfolio",
  description: "Portfolio of Raj Sheth, M.Sc. Cybersecurity student.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          backgroundColor: "#f9fafb",
          color: "#111827",
        }}
      >
        <Navbar />
        <div
          style={{
            minHeight: "80vh",
            maxWidth: "960px",
            margin: "0 auto",
            padding: "2rem 1rem",
          }}
        >
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
