import g1 from "../assets/images/g1.jpg";
import g2 from "../assets/images/g2.jpg";
import g3 from "../assets/images/g3.jpg";
import g4 from "../assets/images/g4.jpg";
import g5 from "../assets/images/g5.jpg";
import g6 from "../assets/images/g6.jpg";
import g7 from "../assets/images/g7.jpg";
import g8 from "../assets/images/g8.jpg";
import g9 from "../assets/images/g9.jpg";

const GALLERY_ITEMS = [
  { src: g1, key: "tha" },
  { src: g2, key: "tn" },
  { src: g3, key: "tl" },
  { src: g4, key: "tha" },
  { src: g5, key: "tn" },
  { src: g6, key: "tb" },
  { src: g7, key: "tn" },
  { src: g8, key: "tn" },
  { src: g9, key: "tl" },
];

export default function GallerySection({ t }) {
  return (
    <section>
      <h2>{t.wh}</h2>
      <p className="sub">{t.ws}</p>
      <div className="gal">
        {GALLERY_ITEMS.map((item, idx) => (
          <figure key={idx}>
            <img src={item.src} alt="" loading="lazy" />
            <figcaption>{t[item.key]}</figcaption>
          </figure>
        ))}
      </div>
      <div className="links">
        <a
          href="https://www.instagram.com/lume_studio_muqimiy/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.ig}
        </a>
      </div>
    </section>
  );
}
