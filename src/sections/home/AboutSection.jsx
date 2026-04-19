import SectionTitle from '../../components/common/SectionTitle.jsx'
import { pillars } from '../../data/siteContent.js'

function AboutSection() {
  return (
    <section className="section" id="sobre">
      <SectionTitle
        eyebrow="Experiência"
        title="Um Rolê Pensado Para Lotar, Conectar E Fidelizar"
        description="A proposta da Villa Bernô é simples: atmosfera forte, show consistente e experiência marcante para o público jovem."
      />

      <div className="cards-grid">
        {pillars.map((pillar, index) => (
          <article
            className="info-card animate-up"
            style={{ transitionDelay: `${80 * index}ms` }}
            key={pillar.title}
          >
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AboutSection
