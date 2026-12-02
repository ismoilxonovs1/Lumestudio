export default function InfoSection({ t, onBookClick }) {
  return (
    <>
      <section className="info">
        <h2>{t.ah}</h2>
        <p className="sub">{t.as}</p>
        <p>
          Yakkasaroy tumani, Mukimi ko‘chasi, 30 / Яккасарайский район, ул. Мукими, 30
          <span>{t.hrs}</span>
        </p>
        <div className="links">
          <a href="tel:+998905604830">+998 90 560 48 30</a>
          <a
            href="https://maps.app.goo.gl/C5XfitfPqtwCT7vM6"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.map}
          </a>
          <a
            href="https://www.instagram.com/lume_studio_muqimiy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://t.me/lume_studio_muqimiy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram
          </a>
        </div>
      </section>
      <div className="band">
        <h2>{t.ch}</h2>
        <button className="cta" type="button" onClick={onBookClick}>
          {t.cta}
        </button>
      </div>
    </>
  );
}
