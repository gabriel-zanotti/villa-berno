import PrimaryButton from '../../components/common/PrimaryButton.jsx'
import SectionTitle from '../../components/common/SectionTitle.jsx'
import { siteInfo } from '../../data/siteContent.js'

function ContactSection() {
  return (
    <section className="section" id="contato">
      <SectionTitle
        eyebrow="Reserva E Contato"
        title="Garanta Sua Mesa Na Próxima Noite"
        description="Atendimento rápido para você reservar pelo WhatsApp ou Instagram."
      />

      <div className="contact-section animate-up">
        <div className="contact-copy">
          <p className="contact-lead">{siteInfo.address}</p>
          <p className="contact-note">Reservas Rápidas Pelo WhatsApp E Instagram.</p>
        </div>

        <div className="contact-actions">
          <PrimaryButton
            href={siteInfo.whatsappUrl}
            variant="solid"
            external
            className="reserve-main-btn"
            icon="whatsapp"
          >
            Reservar no WhatsApp
          </PrimaryButton>
          <PrimaryButton
            href={siteInfo.instagramUrl}
            variant="ghost"
            external
            icon="instagram"
          >
            Abrir Instagram
          </PrimaryButton>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
