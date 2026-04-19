import { siteInfo } from '../../data/siteContent.js'

function FooterSection() {
  return (
    <footer className="footer">
      <small>
        {siteInfo.name} | {new Date().getFullYear()} | {siteInfo.city} |{' '}
        {siteInfo.username}
      </small>
    </footer>
  )
}

export default FooterSection
