export default function Hero({ t, onBookClick }) {
  return (
    <header className="hero">
      <h1>{t.h1}</h1>
      <p>{t.hero}</p>
      <button className="cta" type="button" onClick={onBookClick}>
        {t.cta}
      </button>
    </header>
  );
}
