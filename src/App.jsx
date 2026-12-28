import { projects } from './data/projects'

const skills = [
  { title: 'Front-end', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Bootstrap', 'Tailwind CSS', 'Responsive Design', 'UI/UX Design'] },
  { title: 'Back-end & API', items: ['PHP', 'Laravel', 'Node.js', 'REST API', 'Python'] },
  { title: 'Bases de données', items: ['MySQL', 'MongoDB', 'SQL'] },
  { title: 'Outils', items: ['Git', 'GitHub', 'Linux', 'Figma'] }
]

const technologies = [
  ['react', 'React'], ['larav', 'Laravel'], ['php', 'PHP'], ['mysql', 'MySQL'],
  ['js', 'JavaScript'], ['html', 'HTML'], ['css', 'CSS'], ['python', 'Python'],
  ['java', 'Java'], ['figma', 'Figma'], ['githu', 'GitHub'], ['jira', 'Jira'],
  ['post', 'PostgreSQL'], ['vit', 'Vite'], ['tyl', 'Tailwind CSS']
]

function App() {
  return (
    <div className="site">
      <header className="topbar">
        <div className="container nav">
          <a className="brand" href="#home" aria-label="Retour à l'accueil">
            <span className="brand-mark">AA</span>
            <span>Mouhamed Amine Abdli</span>
          </a>
          <nav className="nav-links" aria-label="Navigation principale">
            <a href="#about">À propos</a>
            <a href="#skills">Compétences</a>
            <a href="#projects">Projets</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow fade-up delay-1"><span className="status-dot"></span>Disponible pour collaborer</p>
              <h1 className="fade-up delay-2">Amine Abdli</h1>
              <p className="role fade-up delay-2">Développeur Web Full Stack</p>
              <p className="lead fade-up delay-3">
                Je conçois et développe des applications web modernes et performantes avec React et Laravel,
                en accordant une attention particulière à la qualité, aux performances et à l'expérience utilisateur.
              </p>
              <div className="actions fade-up delay-4">
                <a className="button primary" href="#projects">Voir les projets</a>
                <a className="button" href="https://github.com/amine-abdli" target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
            <div className="hero-profile fade-up delay-3" aria-label="Portrait d'Amine Abdli">
              <div className="profile-glow"></div>
              <img src="/profile.jpeg" alt="Amine Abdli" />
              <div className="profile-badge badge-react">React</div>
              <div className="profile-badge badge-laravel">Laravel</div>
              <div className="profile-meta"><span>Localisation</span><strong>Maroc</strong></div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="technology" aria-label="Technologies maîtrisées">
            <div className="technology-track">
              {[...technologies, ...technologies].map(([file, name], index) => (
                <div className="technology-item" key={`${file}-${index}`} title={name}>
                  <img src={`/logos/${file}.jpg`} alt={name} />
                </div>
              ))}
            </div>
          </div>
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">À propos</p>
              <h2>Développeur passionné par les solutions web modernes</h2>
            </div>
            <div className="panel about-panel">
              <img src="/profile.jpeg" alt="Photo d'Amine Abdli" className="about-photo" />
              <div className="about-text">
                <p>
                  Je suis développeur web Full Stack, diplômé en Développement Digital (Bac+2) de la
                  Cité des Métiers et des Compétences de Béni Mellal-Khénifra (OFPPT). Je maîtrise
                  le développement d'applications web avec React.js, Laravel, PHP, JavaScript, MySQL et MongoDB.
                </p>
                <p>
                  Passionné par les nouvelles technologies, je transforme les idées en produits numériques
                  utiles et intuitifs. Je cherche à continuer à progresser, à participer à des projets innovants
                  et à contribuer à la création de solutions web performantes.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Compétences</p>
              <h2>Technologies et outils</h2>
            </div>
            <div className="grid skills-grid">
              {skills.map((group) => (
                <article key={group.title} className="card skill-card">
                  <h3>{group.title}</h3>
                  <ul className="tags" aria-label={group.title}>
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Projets</p>
              <h2>Projets sélectionnés depuis GitHub</h2>
              <p className="muted">
                Une sélection de projets publics qui illustrent mon expérience en développement web,
                interfaces utilisateur et solutions applicatives.
              </p>
            </div>
            <div className="grid projects-grid">
              {projects.map((project) => (
                <article key={project.title} className="card project-card">
                  <div className="project-top">
                    <span className="badge">{project.type}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div>
                    <ul className="tags compact" aria-label={`Technologies ${project.title}`}>
                      {project.tech.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <a className="text-link" href={project.url} target="_blank" rel="noreferrer">Voir sur GitHub ↗</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="download-cv" className="section alt cv-section">
          <div className="container cv-content">
            <div className="section-head">
              <p className="eyebrow">Mon parcours</p>
              <h2>Envie d'en savoir plus ?</h2>
              <p className="muted">Téléchargez mon CV pour découvrir mon parcours et mes compétences.</p>
            </div>
            <a className="button primary install-cv" href="/foldrs%20cv/cv2027.pdf" download="CV-Amine-Abdli.pdf">
              Télécharger mon CV
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
        <section id="contact" className="section alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Contact</p>
              <h2>Entrer en contact</h2>
            </div>
            <div className="panel contact-panel">
              <p>N'hésitez pas à me contacter pour une opportunité, une collaboration ou pour échanger autour d'un projet.</p>
              <div className="contact-links">
                <a href="mailto:amine06abdli@email.com">amine06abdli@email.com</a>
                <a href="https://github.com/amine-abdli" target="_blank" rel="noreferrer">github.com/amine-abdli</a>
                <a href="https://www.linkedin.com/in/mohaned-amine-abdli-57950a334/" target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Amine Abdli. Tous droits réservés.</p>
          <a href="#home">Retour en haut</a>
        </div>
      </footer>
    </div>
  )
}

export default App
