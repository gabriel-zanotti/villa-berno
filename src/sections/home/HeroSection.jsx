import wordmark from '../../assets/images/villa-berno-wordmark.png'
import PrimaryButton from '../../components/common/PrimaryButton.jsx'
import { heroPills, siteInfo, weeklyAgenda } from '../../data/siteContent.js'

function HeroSection() {
  const featuredNight = weeklyAgenda[1] ?? weeklyAgenda[0]

  return (
    <section className="hero-section" id="inicio">
      <div className="hero-content animate-up">
        <span className="eyebrow">Villa Bernô | São Bernardo Do Campo</span>
        <h1>{siteInfo.tagline}</h1>
        <p>{siteInfo.description}</p>

        <div className="hero-actions">
          <PrimaryButton href={siteInfo.whatsappUrl} external icon="whatsapp">
            Reservar agora
          </PrimaryButton>
          <PrimaryButton href="#agenda" variant="ghost">
            Ver agenda da semana
          </PrimaryButton>
        </div>
      </div>

      <div className="hero-visual animate-up delay-2">
        <div className="stage-header">
          <span className="stage-kicker">Próximo Encontro</span>
          <h3>{featuredNight?.title}</h3>
          <p>
            {featuredNight?.date} | {featuredNight?.time}
          </p>
        </div>

        <div className="logo-wordmark">
          <img src={wordmark} alt="Logotipo Villa Bernô" />
        </div>

        <div className="stage-tags">
          {heroPills.map((pill) => (
            <article className="stage-item" key={pill.title}>
              <span>{pill.title}</span>
              <strong>{pill.value}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSection
