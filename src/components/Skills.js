import React from "react";

// (Your categorizedSkills object remains exactly the same as you provided)
const categorizedSkills = {
  Frontend: [
    { name: "HTML", percentage: 90, iconUrl: "https://res.cloudinary.com/dexgotdr4/image/upload/v1756893454/html5-original_pldgjb.svg" },
    { name: "CSS", percentage: 85, iconUrl: "https://res.cloudinary.com/dexgotdr4/image/upload/v1756893485/css3-original_eow9i8.svg" },
    { name: "JavaScript", percentage: 65, iconUrl: "https://res.cloudinary.com/dexgotdr4/image/upload/v1756893525/javascript-original_z7flc1.svg" },
    { name: "React", percentage: 75, iconUrl: "https://res.cloudinary.com/dexgotdr4/image/upload/v1756893545/react-original_ys7gpo.svg" },
    { name: "TypeScript", percentage: 70, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Redux", percentage: 65, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
  ],
  Backend: [
    { name: "Node.js", percentage: 75, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Express", percentage: 70, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
    { name: "Python", percentage: 75, iconUrl: "https://res.cloudinary.com/dexgotdr4/image/upload/v1756893636/python-original_mwhcol.svg" },
    { name: "PHP", percentage: 65, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  ],
  Database: [
    { name: "MongoDB", percentage: 75, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "MySQL", percentage: 80, iconUrl: "https://res.cloudinary.com/dexgotdr4/image/upload/v1756893589/mysql-original-wordmark_hwrpsb.svg" },
  ],
  Tools: [
    { name: "GitHub", percentage: 85, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  ],
};

const Skills = () => {
  return (
    <section id="skills" className="about-section section">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>

        {Object.entries(categorizedSkills).map(([category, skills]) => (
          <div key={category} className="skill-category">
            <h3 className="skill-category-title">{category}</h3>
            
            <div className="skills-grid">
              {skills.map((skill) => (
                <div key={skill.name} className="skill-item">
                  {/* Card Section */}
                  <div className="skill-card">
                    <img
                      src={skill.iconUrl}
                      alt={`${skill.name} logo`}
                      className="skill-icon"
                    />
                    <span>{skill.name}</span>
                  </div>

                  {/* Progress Bar Section */}
                  <div className="skill-progress-wrapper">
                    <div className="skill-progress-track">
                      <div
                        className="skill-progress-fill"
                        style={{ "--target-width": `${skill.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
