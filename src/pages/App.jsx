import { useState, useEffect } from 'react'
import heroImg from '../assets/Selfie.jpg'
import cvPDF from '../assets/CV Lucas Gosselin.pdf'
import { projectsData } from '../data/projects.js'
import { skillsData } from '../data/skills.js'

import Header from '../components/header'
import Project from './Project'
import Footer from '../components/footer'

import "../CSS/style.css"

function App() {
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (!selectedProject && window.location.hash) {
      const timer = setTimeout(() => {
        const id = window.location.hash.substring(1);
        if (id) {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [selectedProject]);

  if (selectedProject) {
    return (
      <Project
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
      />
    )
  }

  return (
    <>
      <Header />
      <main>
        <div className="hero-fullscreen">
          <div className="hero-section">
            <img src={heroImg} alt="Photo Lucas Gosselin" className="hero-image" />
            <div id="about-me">
              <h1 className='title'>Lucas <span className='pink'>Gosselin</span></h1>

              <div className='whoAmI'>
                <div className="info-row">
                  <span className="info-label">Spécialité</span>
                  <span>Développement FullStack</span>
                </div>

                <div className="info-row">
                  <span className="info-label">Localisation</span>
                  <span>Lille, France</span>
                </div>

                <div className="info-row">
                  <span className="info-label">Hobby</span>
                  <span>Développement, jeux vidéo, lecture</span>
                </div>

                <div className="info-row">
                  <span className="info-label">Alternance</span>
                  <span>Disponible tout de suite</span>
                </div>
              </div>


              <a href={cvPDF} className="bouton-cv" target="_blank" >Voir mon CV</a>
            </div>
          </div>

          <div className='scroll-wrapper'>
            <a href="#presentation"><button className='bouton-scroll'><i class="fa-solid fa-angle-down"></i></button></a>
          </div>
        </div>

        <div className='presentation' id='presentation'>
          <p>Depuis petit, l'informatique me passionne. Entouré de personnes proches de ce milieu, j'ai rapidement eu un ordinateur dans les mains et j'ai pu découvrir les joies de décortiquer, analyser et comprendre les systèmes informatiques et ce à la fois au niveau hardware que software. Joueur de jeux vidéos, mais aussi grand lecteur, j'ai construit ma culture et une partie de ma vie autour de ces deux piliers.</p>
          <p>C'est au lycée que cette passion pour l'informatique est devenue une vocation. J'ai pu commencer à coder, apprendre les bases du HTML puis du python. Je suis rapidement tombé amoureux du développement, de cette sensation si particulière qu'on a quand on réussit à faire fonctionner un programme sur lequel on travaille depuis des heures.</p>
          <p>Aujourd'hui, je suis un étudiant passionné de développement, et joueur compétitif de Smash Bros à mes heures perdues, je m'intéresse à la création d'applications web et de jeux sous Unity et Godot. Je cherche toujours à utiliser de nouvelles technologies et à relever de nouveaux défis techniques comme lors de mon stage en juin 2026 où j'ai pu avoir la liberté de choisir et d'implémenter les technologies que je jugeait nécessaire au projet auquel on m'avait assigné.</p>
        </div>

        <div id="skills" className="skills-section">
          <h1>Technologies & Compétences</h1>
          <div className="skills-grid">
            {skillsData.map((category, idx) => (
              <div key={idx} className="skill-card">
                <div className="skill-card-header">
                  <i className={category.icon}></i>
                  <h2>{category.category}</h2>
                </div>
                <div className="skill-items">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="skill-item">
                      <i className={skill.iconClass}></i>
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="projets">
          <h1>Mes Projets</h1>
          <div className="projects-grid">
            {projectsData.map(project => {
              const isFeatured = project.id === 1;
              return (
                <div key={project.id} className={`projectCard ${isFeatured ? 'featured-project' : ''}`}>
                  <div className="project-img-wrapper">
                    <img src={project.smallImg} alt={project.name} />
                  </div>
                  <div className="project-info-wrapper">
                    <h2>{project.name}</h2>
                    <p>{project.descriptionCourte}</p>
                    <div className="tech-badges">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="tech-badge">{tech}</span>
                      ))}
                    </div>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className={`btn-view-project ${isFeatured ? 'btn-view-featured' : ''}`}
                    >
                      Voir le projet
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
