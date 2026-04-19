import AutoCarousel from '../../components/common/AutoCarousel.jsx'
import PrimaryButton from '../../components/common/PrimaryButton.jsx'
import SectionTitle from '../../components/common/SectionTitle.jsx'
import { galleryImages } from '../../data/galleryAssets.js'
import { siteInfo } from '../../data/siteContent.js'

function PhotosSection() {
  return (
    <section className="section" id="fotos">
      <SectionTitle
        eyebrow="Sessão De Fotos"
        title="Registros Que Mostram A Vibe Real Da Casa"
        description="As imagens que você colocar na raiz do projeto entram no carrossel após rodar o comando de sincronização."
      />

      <div className="photos-actions animate-up">
        <PrimaryButton href={siteInfo.flickrAlbumUrl} variant="ghost" external>
          Ver sessão de fotos
        </PrimaryButton>
      </div>

      {galleryImages.length > 0 ? (
        <div className="photos-carousel-wrap animate-up delay-2">
          <AutoCarousel
            slides={galleryImages}
            intervalMs={2100}
            speedMs={300}
            ariaLabel="Carrossel de fotos da Villa Bernô"
            className="photos-carousel"
            renderSlide={(image) => (
              <figure className="photo-slide">
                <img src={image.src} alt={image.alt} loading="lazy" />
                <figcaption>{image.label}</figcaption>
              </figure>
            )}
          />
        </div>
      ) : (
        <article className="photos-empty animate-up delay-2">
          <h3>Carrossel Pronto Para Receber Suas Fotos</h3>
          <p>
            Coloque as imagens na raiz do projeto e rode <code>npm run sync:gallery</code>
            . Elas serão copiadas para <code>src/assets/images/gallery</code>.
          </p>
        </article>
      )}
    </section>
  )
}

export default PhotosSection
