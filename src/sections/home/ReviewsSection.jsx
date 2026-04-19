import AutoCarousel from '../../components/common/AutoCarousel.jsx'
import PrimaryButton from '../../components/common/PrimaryButton.jsx'
import SectionTitle from '../../components/common/SectionTitle.jsx'
import { googleReviews, reviewsSummary, siteInfo } from '../../data/siteContent.js'

function renderStars(value) {
  return '★'.repeat(value)
}

function ReviewsSection() {
  return (
    <section className="section" id="avaliacoes">
      <SectionTitle
        eyebrow="Avaliações"
        title="O Que A Galera Fala Da Villa Bernô"
        description="Resumo de reputação para reforçar confiança e conversão de reservas."
      />

      <div className="reviews-summary animate-up">
        <div>
          <small>Média no {reviewsSummary.source}</small>
          <strong>{reviewsSummary.rating}</strong>
          <span>{reviewsSummary.total} avaliações</span>
        </div>

        <PrimaryButton href={siteInfo.mapsUrl} variant="ghost" external>
          Ver no Google
        </PrimaryButton>
      </div>

      <div className="reviews-carousel-wrap animate-up delay-2">
        <AutoCarousel
          slides={googleReviews}
          intervalMs={2600}
          speedMs={320}
          ariaLabel="Carrossel de avaliações do Google"
          className="reviews-carousel"
          renderSlide={(review) => (
            <article className="review-slide">
              <header className="review-author-row">
                <img
                  className="review-avatar"
                  src={review.avatarUrl}
                  alt={`Foto de ${review.author}`}
                  loading="lazy"
                />
                <div className="review-person">
                  <strong className="review-name">{review.author}</strong>
                  <span className="review-origin">{review.origin}</span>
                </div>
              </header>

              <p className="review-stars" aria-label={`${review.rating} estrelas`}>
                {renderStars(review.rating)}
              </p>
              <p className="review-text">“{review.text}”</p>
            </article>
          )}
        />
      </div>
    </section>
  )
}

export default ReviewsSection
