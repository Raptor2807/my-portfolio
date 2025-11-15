// components/ProjectCard.js
export default function ProjectCard({ title, tech, description, link }) {
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "0.5rem",
        padding: "1rem 1.25rem",
        marginBottom: "1rem",
        backgroundColor: "#ffffff",
      }}
    >
      <h3 style={{ fontSize: "1.2rem", marginBottom: "0.3rem" }}>{title}</h3>
      <p style={{ fontSize: "0.9rem", color: "#6b7280", marginBottom: "0.5rem" }}>
        {tech.join(" · ")}
      </p>
      <p style={{ lineHeight: 1.6, marginBottom: link ? "0.7rem" : 0 }}>
        {description}
      </p>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          style={{ fontSize: "0.9rem", textDecoration: "underline" }}
        >
          View details / code
        </a>
      )}
    </div>
  );
}
