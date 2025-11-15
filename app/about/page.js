// app/about/page.js
export default function About() {
  return (
    <main>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>About Me</h1>
      <p style={{ lineHeight: 1.7, marginBottom: "1rem" }}>
        I am a Master's student in Cybersecurity, with a strong interest in offensive
        security, network exploitation, and secure system design. I enjoy breaking
        systems in controlled lab environments to understand how to defend them in
        the real world.
      </p>
      <p style={{ lineHeight: 1.7, marginBottom: "1rem" }}>
        My work includes hands-on penetration testing labs (SMB, web servers, file
        upload vulnerabilities), tool-based enumeration, and structured note-taking
        to build repeatable methodologies.
      </p>

      <h2 style={{ fontSize: "1.4rem", margin: "1.5rem 0 0.5rem" }}>Skills & Tools</h2>
      <ul style={{ lineHeight: 1.7 }}>
        <li>Nmap, Netcat, Wireshark</li>
        <li>Metasploit Framework, msfconsole</li>
        <li>Linux (Kali), Bash scripting</li>
        <li>Web security basics (XSS, file uploads, authentication issues)</li>
        <li>Git, GitHub, and basic CI/CD</li>
      </ul>

      <h2 style={{ fontSize: "1.4rem", margin: "1.5rem 0 0.5rem" }}>What I am looking for</h2>
      <p style={{ lineHeight: 1.7 }}>
        I am interested in working student roles, internships, or junior positions
        related to security operations, penetration testing, or DevSecOps, where I
        can apply my lab experience to real-world environments.
      </p>
    </main>
  );
}
