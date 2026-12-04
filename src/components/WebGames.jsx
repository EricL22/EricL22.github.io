import mushroom from '../assets/image3.png'
import './WebGames.css'

// To add a game, add an entry here. `updates` items can be strings or JSX.
const games = [
  {
    title: 'Stuffy War',
    subtitle: 'Stick War-style fan game',
    image: mushroom,
    href: '/unity/stuffystick',
    updates: [
      '1/12/2025: Initial prototype',
      '1/18: Added attack/death sounds and health bars',
    ],
  },
  {
    title: 'Blood Typing Game',
    subtitle: 'Learn to identify the different blood types',
    image: mushroom,
    href: '/unity/bloodtype',
    updates: [
      '2/6/2021: Initial prototype',
      <>
        8/2022: Discontinued to the release of Nobel Prize’s{' '}
        <a href="https://educationalgames.nobelprize.org/educational/medicine/bloodtypinggame/index.php">
          2021 version
        </a>
        .
      </>,
    ],
  },
]

function WebGames() {
  return (
    <main className="wg">
      {/* Header */}
      <section className="wg-hero">
        <div className="wg-container">
          <p className="wg-eyebrow">Unity WebGL</p>
          <h1>Web Games</h1>
          <p className="wg-lead">
            Various projects incorporating Unity’s WebGL engine.
          </p>
        </div>
      </section>

      {/* Games */}
      <div className="wg-container">
        {games.map((game) => (
          <section key={game.title} className="wg-game">
            {/* Decorative duplicate of the Play link, so the image is clickable too */}
            <a className="wg-media" href={game.href} tabIndex={-1} aria-hidden="true">
              <img src={game.image} alt="" />
            </a>

            <div className="wg-info">
              <h2>{game.title}</h2>
              <p className="wg-subtitle">{game.subtitle}</p>

              <h3>Prerelease Build</h3>
              <ul className="wg-updates">
                {game.updates.map((update, i) => (
                  <li key={i}>{update}</li>
                ))}
              </ul>

              <a className="wg-play" href={game.href}>
                Play
              </a>
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}

export default WebGames
