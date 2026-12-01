import React from 'react';

// --- Step 1: Add the 'sourceCodeLink' to your project data ---
// I've added placeholder GitHub links. You should replace these with your actual repository links.
const projectsData = [
  {
    title: "FoodyBuddy",
    link: "https://foodbuddy-t388.onrender.com/",
    sourceCodeLink: "https://github.com/sivavinay07/FoodBuddy.git",
    description: "A MERN stack food discovery application for browsing and managing food-related content.",
  },
  {
    title: "Mint-clone",
    link: "#",
    sourceCodeLink: "https://github.com/sivavinay07/mint-clone.git",
    description: "A responsive clone of the Mint finance platform, recreating its interface and layout.",
  },
  {
    title: "Employee Management System",
    link: "https://employee-management-system-frontend-72c2.onrender.com",
    sourceCodeLink: "https://github.com/sivavinay07/Employee-Management-System.git",
    description: "A web application for managing employee records.",
  },
  {
    title: 'Hotel Site',
    link: 'https://hotelproject07.niat.tech/',
    sourceCodeLink: 'https://github.com/sivavinay07/Royal-Hotel.git',
    description: "A hotel website built with HTML and CSS, featuring room and hospitality information."
  },
  {
    title: "Trip-advisor-clone",
    link: "#",
    sourceCodeLink: "https://github.com/sivavinay07/TripAdvisor-clone.git",
    description: "A travel discovery and booking interface inspired by TripAdvisor, featuring destination and hotel listings.",
  },
  
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <article key={index} className="project-card flex flex-col justify-between">
              <div>
                <h3 className="project-title">{project.title}</h3>
                {project.description && <p className="project-desc">{project.description}</p>}
              </div>

              {/* --- Step 2: Add a container for the buttons and the new "Source Code" button --- */}
              <div className="mt-4 flex flex-wrap gap-4">
                <a href={project.link} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                  View Project
                </a>
                {/* This button will only show up if you provide a sourceCodeLink */}
                {project.sourceCodeLink && (
                  <a href={project.sourceCodeLink} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                    Source Code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
