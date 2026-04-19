function SocialIcon({ name, className = '' }) {
  const classes = `social-icon ${className}`.trim()

  if (name === 'whatsapp') {
    return (
      <svg
        className={classes}
        viewBox="0 0 16 16"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M8 1.6a6.4 6.4 0 0 0-5.54 9.6l-.78 2.8 2.9-.76A6.4 6.4 0 1 0 8 1.6Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.4"
        />
        <path
          d="M5.9 4.9c-.2 0-.4.1-.5.3l-.4.6c-.2.3-.2.7 0 1.1.3.6.8 1.4 1.6 2.1.8.8 1.7 1.3 2.2 1.6.4.2.8.2 1.1 0l.6-.4c.2-.1.3-.3.3-.5v-.6c0-.2-.1-.4-.3-.5l-1-.5a.6.6 0 0 0-.7.1l-.3.3a.4.4 0 0 1-.4.1 4.2 4.2 0 0 1-1.8-1.8.4.4 0 0 1 .1-.4l.3-.3a.6.6 0 0 0 .1-.7l-.5-1a.6.6 0 0 0-.5-.3Z"
          fill="currentColor"
        />
      </svg>
    )
  }

  if (name === 'instagram') {
    return (
      <svg
        className={classes}
        viewBox="0 0 16 16"
        aria-hidden="true"
        focusable="false"
      >
        <rect
          x="2.2"
          y="2.2"
          width="11.6"
          height="11.6"
          rx="3.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle
          cx="8"
          cy="8"
          r="2.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="11.5" cy="4.6" r="0.9" fill="currentColor" />
      </svg>
    )
  }

  return null
}

export default SocialIcon
