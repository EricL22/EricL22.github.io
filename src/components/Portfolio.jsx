import { Link } from 'react-router-dom'
import reactLogo from '../assets/image.png'
import viteLogo from '../assets/image2.png'
import './Portfolio.css'

// Add an `href` to any project to make its whole card clickable.
// Paths starting with "/" are internal routes; anything else is an external URL.
const personalProjects = [
  {
    title: 'Victorian Kings',
    href: 'https://steamcommunity.com/sharedfiles/filedetails/?id=2453195387',
    text: 'Total Conversion modification for the game Crusader Kings III.',
  },
  {
    title: 'Web Games',
    text: 'Various projects incorporating Unity’s WebGL engine.',
  },
  {
    title: 'Misc. Linguistic Ideas',
    text: 'Tools including character conversions and specifications. May be useful for highly niche fields of East Asian studies.',
  },
]

const collaborativeProjects = [
  {
    title: 'Climate UAV',
    href: 'https://github.com/BKN4uci/Drone-Imaging-Saliency',
    text: 'A Python-based machine learning saliency-extraction algorithm to identify potential wildfire flashpoints from aerial imagery.',
  },
  {
    title: 'Fitness Tracker Application',
    href: 'https://github.com/SusLiu03/ics125proj',
    text: 'A full-stack application for Android mobile phone systems able to generate lifestyle recommendations based on user input and data from a fitness wearable.',
  },
  {
    title: 'King of the Ring',
    href: 'https://coleyoung02.itch.io/king-of-the-ring',
    text: 'Chess-boxing combination game developed as a quarter-long project for the Video Game Development Club at UC Irvine, Spring 2023.',
  },
]

// Renders the title as a link whose ::after covers the whole card (see CSS),
// so clicking the image or any other part of the card follows the link.
function ProjectLink({ href, children }) {
  if (href.startsWith('/')) {
    return (
      <Link to={href} className="pf-link">
        {children}
      </Link>
    )
  }

  return (
    <a href={href} className="pf-link" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function Portfolio() {
  return (
    <main className="pf">
      {/* Hero */}
      <section className="pf-hero">
        <div className="pf-container">
          <p className="pf-eyebrow">Portfolio</p>
          <h1>Eric Lok’s Portfolio</h1>
          <p className="pf-lead">
            Subheading that sets up context, shares more info about the website,
            or generally gets people psyched to keep scrolling.
          </p>
        </div>
      </section>

      {/* Personal Projects */}
      <section className="pf-section">
        <div className="pf-container pf-personal">
          <div className="pf-personal-text">
            <h2>Personal Projects</h2>

            <ul className="pf-list">
              {personalProjects.map((project) => (
                <li
                  key={project.title}
                  className={`pf-list-item${project.href ? ' is-linked' : ''}`}
                >
                  <h3>
                    {project.href ? (
                      <ProjectLink href={project.href}>{project.title}</ProjectLink>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p>{project.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="pf-personal-media">
            <img src={reactLogo} alt="Personal project visual" />
          </div>
        </div>
      </section>

      {/* Collaborative Projects */}
      <section className="pf-section">
        <div className="pf-container">
          <h2>Collaboratory Projects</h2>

          <div className="pf-grid">
            {collaborativeProjects.map((project) => (
              <article
                key={project.title}
                className={`pf-card${project.href ? ' is-linked' : ''}`}
              >
                <div className="pf-card-media">
                  <img src={viteLogo} alt={project.title} />
                </div>
                <div className="pf-card-body">
                  <h3>
                    {project.href ? (
                      <ProjectLink href={project.href}>{project.title}</ProjectLink>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p>{project.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Portfolio
