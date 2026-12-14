const projects = [
  { name: 'Citrus & Co.', type: 'Identity · Food', mark: 'citrus', className: 'project-art-citrus' },
  { name: 'Tide House', type: 'Strategy · Hospitality', mark: 'tide house', className: 'project-art-tide' },
  { name: 'Form Objects', type: 'Identity · Retail', mark: 'form', className: 'project-art-form' },
]

const Work = () => (
  <main className="content-width">
    <header className="page-heading">
      <p className="eyebrow eyebrow-dark">Selected projects</p>
      <h1>A few things we’ve <em>made together.</em></h1>
      <p className="page-lede">Thoughtful work for ambitious people, built to be useful and remembered.</p>
    </header>
    <section className="work-grid" aria-label="Selected projects">
      {projects.map((project) => (
        <article className="project" key={project.name}>
          <div className={`project-art ${project.className}`}><span>{project.mark}</span></div>
          <h2>{project.name}</h2>
          <p>{project.type}</p>
        </article>
      ))}
    </section>
  </main>
)

export default Work