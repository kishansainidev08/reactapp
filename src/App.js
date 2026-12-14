import { Link } from 'react-router'

const App = () => {
  return (
    <main>
      <section className="hero">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=85"
          alt="A bright, welcoming creative studio workspace"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow">Independent creative studio</p>
          <h1>Studio Sunday<span className="hero-period">.</span></h1>
          <p className="hero-description">We make thoughtful identities and digital experiences for people building a better kind of everyday.</p>
          <Link className="button button-light" to="/work">Explore our work <span aria-hidden="true">↗</span></Link>
        </div>
        <span className="hero-index">01 / 04</span>
      </section>
      <section className="home-intro content-width">
        <div>
          <p className="eyebrow eyebrow-dark">Small studio, open minds</p>
          <h2>Good work starts with <em>good questions.</em></h2>
        </div>
        <div className="intro-aside">
          <p>From the first sketch to the final detail, we bring clarity, curiosity, and care to every project.</p>
          <Link className="text-link" to="/services">See what we do <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="principles" aria-label="Studio principles">
        <div className="content-width principle-list">
          <p><span>01</span> Strategy with purpose</p>
          <p><span>02</span> Design with character</p>
          <p><span>03</span> Details that last</p>
        </div>
      </section>
    </main>
  )
}

export default App