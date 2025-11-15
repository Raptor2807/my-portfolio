// app/projects/page.js
import ProjectCard from "../../components/ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "SMB Enumeration & Exploitation Lab",
      tech: ["Nmap", "Metasploit", "SMB", "Kali Linux"],
      description:
        "Scanned and enumerated SMB service, identified supported dialects, discovered weak credentials, and used Metasploit modules to gain a Meterpreter session and retrieve a flag.",
      link: "https://github.com/Raptor2807", // replace with specific repo later
    },
    {
      title: "Web Server Enumeration with MSF",
      tech: ["Metasploit", "HTTP", "Linux"],
      description:
        "Used Metasploit auxiliary HTTP scanners to fingerprint web server versions, enumerate hidden directories (robots.txt), and identify potential attack surface.",
      link: "https://github.com/Raptor2807", // replace with specific repo later
    },
    {
      title: "XODA File Upload Exploitation",
      tech: ["Metasploit", "PHP", "Web Exploitation"],
      description:
        "Exploited a vulnerable XODA web application using the xoda_file_upload Metasploit module to upload a payload, obtain remote access, and pivot further inside the lab network.",
      link: "https://github.com/Raptor2807", // replace with specific repo later
    },
    {
      title: "Security Lab Documentation & Notes",
      tech: ["Obsidian", "Markdown", "Methodology"],
      description:
        "Maintained structured notes and attack paths for multiple labs, including Nmap results, exploitation steps, and remediation suggestions.",
      link: "", // you can link a notes repo or keep empty
    },
  ];

  return (
    <main>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Projects</h1>
      <p style={{ lineHeight: 1.7, marginBottom: "1.5rem" }}>
        A selection of hands-on labs, exploit chains, and documentation that reflect
        my current skills and interests in cybersecurity.
      </p>
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </main>
  );
}
