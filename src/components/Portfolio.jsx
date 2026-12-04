import reactLogo from '../assets/image.png'
import viteLogo from '../assets/image2.png'
import './Portfolio.css'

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
    text: 'Body text for whatever you’d like to add more to the subheading.',
  },
  {
    title: 'Fitness Tracker Application',
    text: 'Body text for whatever you’d like to expand on the main point.',
  },
  {
    title: 'King of the Ring',
    text: 'Body text for whatever you’d like to share more.',
  },
]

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
                <li key={project.title} className="pf-list-item">
                  <h3>
                    {project.href ? (
                      <a href={project.href}>{project.title}</a>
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
              <article key={project.title} className="pf-card">
                <div className="pf-card-media">
                  <img src={viteLogo} alt={project.title} />
                </div>
                <div className="pf-card-body">
                  <h3>{project.title}</h3>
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
