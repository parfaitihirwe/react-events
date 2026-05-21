import { useState, useEffect } from "react";
import B from "../images/B.png";
import C from "../images/C.png";
import D from "../images/D.png";

const localImages = [B, C, D];

function CaseStudyCard({ tag, tagColor, title, description, image, imageLeft, liveUrl }) {
  return (
    <div className={`card ${imageLeft ? "reverse" : ""}`}>
      <div className="card-text">
        <span className="tag" style={{ backgroundColor: tagColor }}>
          {tag}
        </span>
        <h3>{title}</h3>
        <p>{description}</p>
        <a href={liveUrl} target="_blank" rel="noreferrer">
          <button className="case-btn">View case study →</button>
        </a>
      </div>
      <div className="card-image">
        <img src={image} alt={title} />
      </div>
    </div>
  );
}

export default function CaseStudies() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://my-api-i3oo.onrender.com/api/projects")
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const tagColors = ["#ff9800", "#2196f3", "#9c27b0", "#4caf50"];

  return (
    <section className="case-studies" id="case-studies">
      <h2>Case Studies</h2>
      <p className="section-subtitle">
        Students often struggle to find lecture notes and study materials in one
        place. Resources are scattered across WhatsApp groups, emails, and
        different platforms, making studying inefficient.
      </p>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading projects...</p>
      ) : (
        projects.map((project, index) => (
          <CaseStudyCard
            key={project._id}
            tag={project.techStack?.[0] || "Project"}
            tagColor={tagColors[index % tagColors.length]}
            title={project.title}
            description={project.description}
            image={localImages[index % localImages.length]}
            imageLeft={index % 2 !== 0}
            liveUrl={project.liveUrl}
          />
        ))
      )}
    </section>
  );
}