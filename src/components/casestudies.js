import project1 from "../images/B.png";
import project2 from "../images/C.png";
import project3 from "../images/D.png";

const projects = [
  {
    id: 1,
    tag: "EdTech",
    tagColor: "#ff9800",
    title: "UI/UX Designer & Front-end Developer",
    description:
      "To design a simple and organized web platform where students can easily upload, find, and download academic materials.",
    image: project1,
    imageLeft: false,
  },
  {
    id: 2,
    tag: "EdTech",
    tagColor: "#2196f3",
    title: "School Management Dashboard",
    description:
      "Schools struggle to manage student records and communication efficiently. Create a centralized dashboard for managing school data.",
    image: project2,
    imageLeft: true,
  },
  {
    id: 3,
    tag: "Finance",
    tagColor: "#9c27b0",
    title: "E-Learning Website",
    description:
      "Students find it hard to follow online courses due to complex and cluttered platforms. Design a simple and engaging platform for online learning.",
    image: project3,
    imageLeft: false,
  },
];

function CaseStudyCard({ tag, tagColor, title, description, image, imageLeft }) {
  return (
    <div className={`card ${imageLeft ? "reverse" : ""}`}>
      <div className="card-text">
        <span className="tag" style={{ backgroundColor: tagColor }}>
          {tag}
        </span>
        <h3>{title}</h3>
        <p>{description}</p>
        <button className="case-btn">View case study →</button>
      </div>
      <div className="card-image">
        <img src={image} alt={title} />
      </div>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section className="case-studies" id="case-studies">
      <h2>Case Studies</h2>
      <p className="section-subtitle">
        Students often struggle to find lecture notes and study materials in one
        place. Resources are scattered across WhatsApp groups, emails, and
        different platforms, making studying inefficient.
      </p>
      {projects.map((project) => (
        <CaseStudyCard key={project.id} {...project} />
      ))}
    </section>
  );
}