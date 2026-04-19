import SocialIcon from '../components/common/SocialIcon.jsx'
import Header from '../components/layout/Header.jsx'
import HeroSection from '../sections/home/HeroSection.jsx'
import MarketingCarouselSection from '../sections/home/MarketingCarouselSection.jsx'
import AboutSection from '../sections/home/AboutSection.jsx'
import ScheduleSection from '../sections/home/ScheduleSection.jsx'
import PhotosSection from '../sections/home/PhotosSection.jsx'
import ReviewsSection from '../sections/home/ReviewsSection.jsx'
import ContactSection from '../sections/home/ContactSection.jsx'
import MapSection from '../sections/home/MapSection.jsx'
import FooterSection from '../sections/home/FooterSection.jsx'
import { siteInfo } from '../data/siteContent.js'

function HomePage() {
  return (
    <div className="page-shell">
      <div className="bg-shape bg-shape-left" aria-hidden="true"></div>
      <div className="bg-shape bg-shape-right" aria-hidden="true"></div>

      <Header />

      <main className="page-main">
        <HeroSection />
        <MarketingCarouselSection />
        <AboutSection />
        <ScheduleSection />
        <PhotosSection />
        <ReviewsSection />
        <ContactSection />
        <MapSection />
      </main>

      <a
        className="floating-reserve"
        href={siteInfo.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Reservar no WhatsApp"
        title="Reservar no WhatsApp"
      >
        <SocialIcon name="whatsapp" className="btn-icon" />
      </a>

      <FooterSection />
    </div>
  )
}

export default HomePage
