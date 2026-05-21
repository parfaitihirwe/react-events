import { useState } from "react";
import work1 from "../images/E.png";
import work2 from "../images/F.png";

const works = [
  {
    id: 1,
    title: "Student Resource Platform",
    description:
      "Recently, I worked on designing and developing a web platform that allows students to easily access and share study materials. The project focuses on solving the problem of scattered academic resources by providing a clean, organized interface with categories and search functionality.",
    image: work1,
  },
  {
    id: 2,
    title: "School Management Dashboard",
    description:
      "Recently, I worked on designing a school management dashboard aimed at helping schools manage student information, attendance, and announcements in one centralized system. The design focuses on simplicity and efficiency.",
    image: work2,
  },
];

export default function RecentWork() {
  const [current, setCurrent] = useState(0);

  function handlePrev() {
    setCurrent((prev) => (prev === 0 ? works.length - 1 : prev - 1));
  }

  function handleNext() {
    setCurrent((prev) => (prev === works.length - 1 ? 0 : prev + 1));
  }

  const work = works[current];

  return (
    <section className="recent-work" id="recent-work">
      <h2>Recent Work</h2>
      <p className="rw-subtitle">
        Solving user & business problems since last 2+ years.
      </p>

      <div className="rw-slider">
        <button className="arrow-btn" onClick={handlePrev}>
          ‹
        </button>

        <div className="rw-cards">
          <div className="rw-card">
            <img src={work.image} alt={work.title} />
            <h3>{work.title}</h3>
            <p>{work.description}</p>
          </div>
        </div>

        <button className="arrow-btn" onClick={handleNext}>
          ›
        </button>
      </div>
    </section>
  );
}