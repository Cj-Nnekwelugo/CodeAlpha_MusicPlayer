const paths = {
  wave: <><path d="M2 12h3l3-8 5 16 3-8h6" /><path d="M2 17h3l3-8 5 12 3-8h6" /></>,
  headphones: <><path d="M3 14v-3a9 9 0 0 1 18 0v3" /><rect x="3" y="13" width="4" height="7" rx="2" /><rect x="17" y="13" width="4" height="7" rx="2" /></>,
  play: <path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none" />,
  pause: <><path d="M8 5h3v14H8z" fill="currentColor" stroke="none" /><path d="M15 5h3v14h-3z" fill="currentColor" stroke="none" /></>,
  previous: <><path d="M6 5v14" /><path d="m19 5-10 7 10 7z" fill="currentColor" stroke="none" /></>,
  next: <><path d="M18 5v14" /><path d="m5 5 10 7-10 7z" fill="currentColor" stroke="none" /></>,
  volume: <><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M19 5a10 10 0 0 1 0 14" /></>,
  equalizer: <><path d="M5 19V9" /><path d="M5 5v1" /><path d="M12 19v-5" /><path d="M12 10V5" /><path d="M19 19v-9" /><path d="M19 6V5" /></>,
  music: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
}

function Icon({ name, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

export default Icon
