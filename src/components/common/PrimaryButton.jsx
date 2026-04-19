import SocialIcon from './SocialIcon.jsx'

function PrimaryButton({
  href,
  children,
  variant = 'solid',
  external = false,
  className = '',
  icon = '',
}) {
  return (
    <a
      className={`btn btn-${variant} ${className}`.trim()}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      {icon ? <SocialIcon name={icon} className="btn-icon" /> : null}
      <span className="btn-label">{children}</span>
    </a>
  )
}

export default PrimaryButton
