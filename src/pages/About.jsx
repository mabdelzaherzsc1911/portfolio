// src/pages/About.jsx
export default function About() {
  return (
    <section style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 20px" }}>
      <h2 style={{ fontSize: "36px", marginBottom: "24px", textAlign: "center" }}>About Me</h2>
      <p><strong>Mariam Abdelzaher Aboelazm</strong></p>
      <p>Front-End Developer | Egypt | 01009383652 | <a href="mailto:mariamabdelzaher67@gmail.com">mariamabdelzaher67@gmail.com</a></p>
      <p>LinkedIn: <a href="https://www.linkedin.com/in/mariam-abdelzaher-527693263" target="_blank" rel="noopener noreferrer">Profile</a></p>

      <h3 style={{ marginTop: "24px" }}>Professional Summary</h3>
      <p>Motivated Front-End Developer with strong experience in HTML5, CSS3, JavaScript (ES6+), and React.js. Skilled in building responsive web applications and converting Figma designs into pixel-perfect interfaces. Strong team player with hands-on experience in collaborative projects using Git and GitHub. Seeking Junior Developer or Internship opportunities.</p>

      <h3 style={{ marginTop: "24px" }}>Soft Skills</h3>
      <ul>
        <li>Strong Teamwork & Collaboration</li>
        <li>Problem Solving</li>
        <li>Attention to Detail</li>
        <li>Fast Learner</li>
        <li>Good Communication</li>
      </ul>

      <h3 style={{ marginTop: "24px" }}>Technical Skills</h3>
      <ul>
        <li>Frontend: HTML5, CSS3, JavaScript (ES6+), React.js</li>
        <li>Styling: Bootstrap, Tailwind CSS</li>
        <li>Tools: Git, GitHub</li>
        <li>UI/UX: Figma Implementation, Responsive Design, User-Centered Design</li>
        <li>Concepts: DOM Manipulation, API Integration, Component-Based Architecture, State & Props, Local Storage</li>
      </ul>

      <h3 style={{ marginTop: "24px" }}>Education & Training</h3>
      <ul>
        <li>Front-End React Intensive Course (4 Months)</li>
        <li>ITI UI/UX Training</li>
        <li>Web Masters Egypt – React Training</li>
      </ul>
    </section>
  );
}