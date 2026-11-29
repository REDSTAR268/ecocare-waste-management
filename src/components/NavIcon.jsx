
function NavIcon({ name, className = '' }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {name === 'home' && (
        <g {...common}>
          <path d="M5 22 L24 6 L43 22" />
          <path d="M10 20 V42 H38 V20" />
          <path d="M19 42 V29 H29 V42" />
          <path
            className="home-door"
            d="M19 29 H29 V42 H19 Z"
            transformOrigin="19px 35.5px"
          />
          <circle cx="26" cy="36" r="0.8" fill="currentColor" stroke="none" />
        </g>
      )}

      {name === 'services' && (
        <g {...common}>
          <path d="M4 12 H29 V34 H4 Z" />
          <path d="M29 20 H37 L44 28 V34 H29 Z" />
          <g className="service-wheel service-wheel-one">
            <circle cx="12" cy="36" r="5" />
            <path d="M12 33 V39 M9 36 H15" />
          </g>
          <g className="service-wheel service-wheel-two">
            <circle cx="36" cy="36" r="5" />
            <path d="M36 33 V39 M33 36 H39" />
          </g>
        </g>
      )}

      {name === 'recycling' && (
        <g {...common}>
          <g className="recycle-arrows">
            <path d="M21 7 L29 7 L26 2" />
            <path d="M29 7 L36 19" />
            <path d="M39 24 L35 31 L41 31" />
            <path d="M35 31 H21" />
            <path d="M15 36 L11 29 L8 34" />
            <path d="M11 29 L18 17" />
          </g>
          <path d="M22 16 L17 25 L22 25 L19 32 L31 21 L26 21 L29 16 Z" />
        </g>
      )}

      {name === 'request' && (
        <g {...common}>
          <path d="M13 7 H29 L37 15 V42 H13 Z" />
          <path d="M29 7 V15 H37" />
          <path d="M19 23 H31 M19 29 H31 M19 35 H26" />
          <g className="request-paper">
            <path d="M8 13 H25 V37 H8 Z" />
            <path d="M12 20 H21 M12 25 H21 M12 30 H18" />
          </g>
        </g>
      )}

      {name === 'track' && (
        <g {...common}>
          <path
            className="track-pin"
            d="M24 43 C19 35 9 25 9 18 A15 15 0 1 1 39 18 C39 25 29 35 24 43 Z"
          />
          <circle cx="24" cy="18" r="5" />
          <circle className="track-pulse" cx="24" cy="18" r="11" />
        </g>
      )}

      {name === 'requests' && (
        <g {...common}>
          <path d="M10 5 H34 Q38 5 38 9 V41 H10 Z" />
          <path d="M16 15 H31 M16 22 H31 M16 29 H31" />
          <path className="request-fold" d="M25 41 V33 H38" />
        </g>
      )}
    </svg>
  )
}

export default NavIcon
