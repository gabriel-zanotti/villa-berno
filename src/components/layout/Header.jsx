import { useEffect, useState } from 'react'
import logo from '../../assets/images/villa-berno-logo.jpg'
import SocialIcon from '../common/SocialIcon.jsx'
import { navLinks, siteInfo } from '../../data/siteContent.js'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const getScrollTop = () =>
    window.pageYOffset ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 980) {
        setIsMenuOpen(false)
      }
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  const handleNavClick = (event, href) => {
    if (!href.startsWith('#')) {
      closeMenu()
      return
    }

    const id = href.slice(1)
    const target = document.getElementById(id)
    if (!target) {
      closeMenu()
      return
    }

    event.preventDefault()

    if (id === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'auto' })
      closeMenu()
      return
    }

    const header = document.querySelector('.topbar')
    const headerOffset = (header?.getBoundingClientRect().height ?? 0) + 18
    const top =
      target.getBoundingClientRect().top + getScrollTop() - headerOffset

    window.scrollTo({ top: Math.max(top, 0), behavior: 'auto' })
    closeMenu()
  }

  return (
    <header className={`topbar ${isMenuOpen ? 'is-menu-open' : ''}`.trim()}>
      <a
        href="#inicio"
        className="brand"
        aria-label="Ir para o início"
        onClick={(event) => handleNavClick(event, '#inicio')}
      >
        <img src={logo} alt="Logo da Villa Bernô" className="brand-logo" />
        <span>
          <strong>{siteInfo.name}</strong>
          <small>Lounge jovem em SBC</small>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="Navegação principal">
        <ul className="nav-list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a
        className="header-cta header-cta-reserve"
        href={siteInfo.whatsappUrl}
        target="_blank"
        rel="noreferrer"
      >
        <SocialIcon name="whatsapp" className="btn-icon" />
        <span className="btn-label">Reservar agora</span>
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-nav"
        onClick={() => setIsMenuOpen((current) => !current)}
      >
        <span className="menu-toggle-line"></span>
        <span className="menu-toggle-line"></span>
        <span className="menu-toggle-line"></span>
      </button>

      <nav className="mobile-nav" id="mobile-nav" aria-label="Menu mobile">
        <ul className="mobile-nav-list">
          {navLinks.map((link) => (
            <li key={`mobile-${link.href}`}>
              <a
                className="mobile-nav-link"
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-nav-actions">
          <a
            className="mobile-nav-action reserve"
            href={siteInfo.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            <SocialIcon name="whatsapp" className="btn-icon" />
            <span>Reservar Agora</span>
          </a>

          <a
            className="mobile-nav-action instagram"
            href={siteInfo.instagramUrl}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            <SocialIcon name="instagram" className="btn-icon" />
            <span>Instagram</span>
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Header
