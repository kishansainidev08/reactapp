const services = [
  { title: 'Brand strategy', description: 'Positioning, naming, and a clear point of view to help your business stand apart.' },
  { title: 'Visual identity', description: 'Flexible identity systems that feel unmistakably yours, from first impression to fine print.' },
  { title: 'Digital experiences', description: 'Thoughtful websites that make it easy for people to understand, explore, and act.' },
]

const Services = () => (
  <main className="content-width">
    <header className="page-heading">
      <p className="eyebrow eyebrow-dark">What we do</p>
      <h1>Clear thinking. <em>Considered making.</em></h1>
      <p className="page-lede">We bring the right mix of strategy and design to move good ideas forward.</p>
    </header>
    <section className="service-list" aria-label="Studio services">
      {services.map((service, index) => (
        <article className="service-row" key={service.title}>
          <span className="service-number">0{index + 1}</span>
          <h2>{service.title}</h2>
          <p>{service.description}</p>
        </article>
      ))}
    </section>
  </main>
)

export default Services