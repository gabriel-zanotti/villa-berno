import AutoCarousel from '../../components/common/AutoCarousel.jsx'
import SectionTitle from '../../components/common/SectionTitle.jsx'
import { galleryImages } from '../../data/galleryAssets.js'
import { marketingSlides } from '../../data/siteContent.js'

function MarketingCarouselSection() {
  const slides = marketingSlides.map((slide, index) => {
    const image = galleryImages.length
      ? galleryImages[index % galleryImages.length]
      : null

    return {
      ...slide,
      image,
    }
  })

  return (
    <section className="section" id="carrossel-principal">
      <SectionTitle
        eyebrow="Destaques Da Casa"
        title="Experiência Da Villa Bernô Em Movimento"
        description="Um carrossel com os principais apelos da casa: ambiente, bebidas, energia e proposta da noite jovem em SBC."
      />

      <div className="marketing-carousel-wrap animate-up">
        <AutoCarousel
          slides={slides}
          intervalMs={2200}
          speedMs={320}
          ariaLabel="Carrossel de destaques da Villa Bernô"
          className="marketing-carousel"
          renderSlide={(slide) => (
            <article
              className="marketing-slide"
              style={
                slide.image
                  ? { backgroundImage: `url(${slide.image.src})` }
                  : undefined
              }
            >
              <div className="marketing-slide-overlay">
                <span>{slide.kicker}</span>
                <h3>{slide.title}</h3>
                <p>{slide.description}</p>
                <strong>{slide.tag}</strong>
              </div>
            </article>
          )}
        />
      </div>
    </section>
  )
}

export default MarketingCarouselSection
