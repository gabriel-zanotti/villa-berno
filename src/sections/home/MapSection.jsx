import SectionTitle from '../../components/common/SectionTitle.jsx'
import PrimaryButton from '../../components/common/PrimaryButton.jsx'
import { siteInfo } from '../../data/siteContent.js'

function MapSection() {
  return (
    <section className="section" id="localizacao">
      <SectionTitle
        eyebrow="Localização"
        title="Como Chegar Na Villa Bernô"
        description="Confira o mapa abaixo e abra a rota no Google Maps para chegar rápido."
      />

      <div className="map-shell animate-up">
        <iframe
          title="Mapa da localização da Villa Bernô"
          src={siteInfo.mapEmbedUrl}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        <div className="map-actions">
          <PrimaryButton href={siteInfo.mapsUrl} external>
            Saiba como chegar
          </PrimaryButton>
        </div>
      </div>
    </section>
  )
}

export default MapSection
