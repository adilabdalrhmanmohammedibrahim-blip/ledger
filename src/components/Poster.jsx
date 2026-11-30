export function Poster({ src, title }) {
  if (!src) {
    return <span className="poster poster-empty">{title.slice(0, 1)}</span>;
  }

  return <img className="poster" src={src} alt="" />;
}
