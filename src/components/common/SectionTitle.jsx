function SectionTitle({ eyebrow, title, description, id }) {
  return (
    <header className="section-title" id={id}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </header>
  )
}

export default SectionTitle
