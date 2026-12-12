import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const skillGroups = [
  { title: "Backend", items: ["Java", "Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "REST APIs", "Spring Security", "Microservices"] },
  { title: "Frontend", items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "API Integration"] },
  { title: "Database & Messaging", items: ["PostgreSQL", "MySQL", "Redis", "Apache Kafka"] },
  { title: "Cloud & DevOps", items: ["AWS", "Docker", "Jenkins", "Git", "Bitbucket", "Maven", "Linux"] },
  { title: "Testing & Practices", items: ["JUnit", "Mockito", "SonarQube", "Agile/Scrum", "SOLID", "Design Patterns"] }
];

function App() {
  return (
    <>
      <header className="nav">
        <a className="brand" href="#home"><span>Y</span>T.</a>
        <nav>
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a>
          <a href="#experience">Experience</a><a href="#contact" className="nav-cta">Let's talk <span>↗</span></a>
        </nav>
      </header>
      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><i></i> OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES</div>
            <p className="intro">Hello, I'm</p>
            <h1>Yash <span>Thakare.</span></h1>
            <h2>Java Full Stack <em>Developer</em></h2>
            <p className="hero-text">I’m a 2026 Computer Science graduate with six months of Java Developer internship experience. I build backend applications and REST APIs using Java and Spring Boot, work with relational databases, and enjoy creating practical software through continuous learning.</p>
            <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <span>↗</span></a><a className="button secondary" href="#contact">Get in touch</a><a className="button resume-button" href="/resume.pdf" target="_blank" rel="noreferrer">View Resume <span>↗</span></a></div>
            <div className="hero-meta">
              <div><strong>2026</strong><small>B.E. Computer Science</small></div>
              <div><strong>6 Months</strong><small>Java Developer Internship</small></div>
              <div><strong>7.58</strong><small>Graduation CGPA</small></div>
            </div>
          </div>
          <div className="hero-art" aria-label="Developer profile graphic">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="glow"></div>
            <div className="code-card"><div className="window"><b></b><b></b><b></b><span>developer.java</span></div>
              <div className="code-lines">
                <p><span className="purple">public class</span> <span className="blue">Developer</span> {"{"}</p>
                <p className="indent"><span className="purple">String</span> name = <span className="green">"Yash"</span>;</p>
                <p className="indent"><span className="purple">String</span> focus = <span className="green">"Java"</span>;</p>
                <p className="indent"><span className="purple">String</span> framework = <span className="green">"Spring Boot"</span>;</p>
                <p className="indent"><span className="purple">boolean</span> keepLearning = <span className="orange">true</span>;</p>
                <p className="indent"><span className="purple">void</span> <span className="blue">build</span>() {"{"}</p>
                <p className="indent2">solveProblems();</p><p className="indent">{"}"}</p><p>{"}"}</p>
              </div><div className="code-footer"><span>●</span> Learning. Building. Improving.</div>
            </div>
            <div className="float-chip chip-java">☕ Java</div><div className="float-chip chip-spring">✳ Spring Boot</div><div className="float-chip chip-db">▤ PostgreSQL</div><div className="hero-orb">YT</div>
          </div>
          <a className="scroll" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="section about" id="about">
          <div className="section-label">01 / ABOUT ME</div>
          <div className="about-grid">
            <h2>Building useful<br/><span>things with code.</span></h2>
            <div className="about-copy">
              <p className="large">I'm a Computer Science and Engineering graduate focused on Java backend and full-stack development.</p>
              <p>I have six months of internship experience as a Java Developer Intern at GravityTech Software Solutions. My technical foundation includes Core Java, object-oriented programming, Java 8 features, Spring Boot, RESTful APIs, Hibernate, and SQL/database integration.</p>
              <p>Through personal and academic projects, I have explored event-driven backend processing with Apache Kafka and computer-vision concepts for an assistive object-detection system. I value clean, maintainable code, debugging carefully, and learning new technologies through practical work.</p>
              <div className="facts">
                <div><small>EDUCATION</small><strong>B.E. Computer Science</strong><span>2022 — 2026</span></div>
                <div><small>CGPA</small><strong>7.58 / 10</strong><span>P. R. Pote College</span></div>
                <div><small>LOCATION</small><strong>Pune, India</strong><span>Open to opportunities</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills" id="skills">
          <div className="section-label">02 / TECHNICAL SKILLS</div>
          <div className="section-heading"><h2>My technical <span>toolkit.</span></h2><p>Technologies, concepts, and tools listed in my resume.</p></div>
          <div className="skill-grid">
            {skillGroups.map((group, index) => <div className="skill-card" key={group.title}>
              <div className="skill-icon">{String(index + 1).padStart(2, "0")}</div>
              <h3>{group.title}</h3><div className="tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </div>)}
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-label">03 / SELECTED PROJECTS</div>
          <div className="section-heading"><h2>Projects that turn<br/><span>ideas into reality.</span></h2><p>Backend engineering and applied computer-vision work.</p></div>
          <div className="project-list">
            <article className="project-card">
              <div className="project-number">PROJECT 01</div>
              <div className="project-main">
                <div className="project-type">BACKEND DEVELOPMENT · TEAM PROJECT</div>
                <h3>Event-Driven Notification Engine</h3>
                <p>A backend application that processes financial events and sends notifications through multiple delivery channels.</p>
                <ul className="project-points">
                  <li>Developed REST APIs for financial event processing.</li>
                  <li>Integrated Apache Kafka for asynchronous event handling.</li>
                  <li>Implemented Email, SMS, WhatsApp, Push, and In-App notifications.</li>
                  <li>Added delivery status tracking, retry handling, and Dead Letter Queue support.</li>
                </ul>
                <div className="tags">{["Java 17", "Spring Boot", "Kafka", "PostgreSQL", "Twilio", "Docker"].map(x => <span key={x}>{x}</span>)}</div>
              </div>
            </article>
            <article className="project-card">
              <div className="project-number">PROJECT 02</div>
              <div className="project-main">
                <div className="project-type">AI / MACHINE LEARNING · TEAM PROJECT</div>
                <h3>Smart Object Detection and Recognition System</h3>
                <p>An assistive system designed to identify surrounding objects and provide spoken feedback for visually impaired people.</p>
                <ul className="project-points">
                  <li>Used YOLO and ResNet models for object detection and recognition.</li>
                  <li>Applied OpenCV for image and video processing.</li>
                  <li>Integrated Text-to-Speech to announce detected objects through audio.</li>
                  <li>Designed the system around camera input and real-time object recognition.</li>
                </ul>
                <div className="tags">{["Python", "YOLO", "ResNet", "OpenCV", "Text-to-Speech"].map(x => <span key={x}>{x}</span>)}</div>
              </div>
            </article>
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="section-label">04 / PROFESSIONAL EXPERIENCE & EDUCATION</div>
          <div className="section-heading"><h2>Experience that <span>shaped me.</span></h2></div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div><div className="timeline-date">APR 2026 — SEP 2026</div>
              <div><h3>Java Developer Intern</h3><h4>GravityTech Software Solutions · Pune, Maharashtra</h4>
                <ul className="experience-points">
                  <li>Worked on Java programming and backend development tasks.</li>
                  <li>Applied Core Java and object-oriented programming concepts.</li>
                  <li>Worked with Spring Boot and REST API development.</li>
                  <li>Used SQL and database connectivity in application tasks.</li>
                  <li>Practiced debugging and collaborated with the development team.</li>
                </ul>
              </div>
            </div>
            <div className="timeline-item"><div className="timeline-dot"></div><div className="timeline-date">2022 — 2026</div><div><h3>B.E. in Computer Science & Engineering</h3><h4>P. R. Pote (Patil) College of Engineering & Management · Amravati</h4><p>Built a foundation in computer science, programming, software engineering, databases, and problem-solving.</p><span className="timeline-tag">CGPA 7.58 / 10</span></div></div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="section-label">05 / GET IN TOUCH</div>
          <div className="contact-content"><p className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</p><h2>Let's build<br/><span>something great.</span></h2><p>I'm interested in entry-level Java Developer, Backend Developer, Spring Boot Developer, and Full Stack Developer opportunities.</p>
            <a className="button primary whatsapp-button" href="https://wa.me/919890438745?text=Hello%20Yash%2C%20I%20visited%20your%20portfolio." target="_blank" rel="noreferrer">Say hello on WhatsApp <span>↗</span></a>
            <div className="contact-links"><a href="mailto:yashpthakare104@gmail.com">yashpthakare104@gmail.com ↗</a><a href="https://www.linkedin.com/in/yash-thakare-252609290/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
          </div>
        </section>
      </main>
      <footer><a className="brand" href="#home"><span>Y</span>T.</a><p>Designed & built by Yash Thakare · 2026</p><a href="#home">BACK TO TOP ↑</a></footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
