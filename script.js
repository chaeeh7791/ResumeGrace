// Profile
const profileSection = document.getElementById("professionalSummary");
profileSection.innerHTML = `
<h2>Professional Summary</h2>
<p>Junior IT professional with a software development background and strong foundational knowledge of IT systems, troubleshooting, and databases.Reliable, detail-oriented, and quick to learn new tools and procedures.<br/>
Experienced in customer-facing and team-based roles, bringing strong problem-solving and communication skills.</p>`;

// Skills
const skills = [
  "IT Support Fundamentals",
  "Troubleshooting",
  "Documentation",
  "JavaScript",
  "React",
  "Java",
  "Python",
  "MySQL",
  "Git",
  "Docker (basic)",
  "REST APIs",
  "Team Collaboration",
];
const skillsList = document.getElementById("coreSkills-list");
skillsList.innerHTML = skills.map((skill) => `<li>${skill}</li>`).join("");

// Education
const educationContent = document.getElementById("education-content");
educationContent.innerHTML = `
<p><strong>Southern Alberta Institute of Technology (SAIT)</strong><br/>
Diploma – Software Development, May 2025</p>
`;

// Projects
const projectsContent = document.getElementById("capstoneProject-content");
projectsContent.innerHTML = `
<p><strong>Technology Evaluation – Apache Flink (Pason Use Case)</strong><br/>
- Evaluated emerging data technologies for business use<br/>
- Tested system performance, scalability, and reliability<br/>
- Documented findings and presented results to technical and non-technical stakeholders</p>
`;

// Work Experience
const experienceContent = document.getElementById("experience-content");
experienceContent.innerHTML = `
<p><strong>Cashier – Bento Sushi, Calgary, AB (Jan 2023 – Present)</strong><br/>
- Handled customer transactions accurately and resolved inquiries efficiently<br/>
- Managed POS systems, following procedural and security guidelines<br/>
- Collaborated with team members to maintain smooth daily operations</p>
<p><strong>Cake Decorator – WOW Bakery, Calgary, AB (Jan 2022 – Dec 2022)</strong><br/>
- Maintained precise attention to detail while designing and decorating products<br/>
- Managed inventory and prepared workflow documentation to ensure timely delivery<br/>
- Communicated with customers to understand requirements, improving service satisfaction</p>`;

// Volunteer Experience
const volunteerContent = document.getElementById("volunteerExperience-content");
volunteerContent.innerHTML = `
<p><strong>Volunteer – Piano Accompanist, Calgary Central Full Gospel Church (Jan 2023 – Present)</strong><br/>
- Provide live accompaniment for weekly services and events, ensuring accurate timing and coordination<br/>
- Maintain schedules and organize musical arrangements<br/>
- Collaborate with team members to support smooth program execution</p>
`;
