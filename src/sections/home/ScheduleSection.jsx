import SectionTitle from '../../components/common/SectionTitle.jsx'
import { weeklyAgenda } from '../../data/siteContent.js'

function ScheduleSection() {
  return (
    <section className="section" id="agenda">
      <SectionTitle
        eyebrow="Nossa Semana"
        title="Agenda Da Villa Bernô"
        description="Uma grade pensada para manter a casa cheia, ativa e com experiência de ponta em todos os dias-chave."
      />

      <div className="agenda-board animate-up">
        <div className="agenda-board-head" aria-hidden="true">
          <span className="agenda-dot"></span>
          <strong>Nossa Semana</strong>
          <small>Villa Bernô</small>
        </div>

        <div className="agenda-board-list">
          {weeklyAgenda.map((item, index) => (
            <article
              className="agenda-row animate-up"
              style={{ transitionDelay: `${80 * index}ms` }}
              key={`${item.date}-${item.title}`}
            >
              <div className="agenda-row-main">
                <p>
                  <strong>{item.date}</strong> | {item.time}
                </p>
                <h3>{item.title}</h3>
              </div>

              <span className="agenda-row-highlight">{item.highlight}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ScheduleSection
