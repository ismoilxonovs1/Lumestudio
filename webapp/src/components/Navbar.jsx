export default function Navbar({ lang, setLang, scrolled }) {
  return (
    <nav className={scrolled ? "nav s" : "nav"} id="nav">
      <div className="ni">
        <div className="logo">
          Lume<span>studio</span>
        </div>
        <div className="lang">
          <button
            id="bu"
            type="button"
            aria-pressed={lang === "uz"}
            onClick={() => setLang("uz")}
          >
            UZ
          </button>
          <button
            id="br"
            type="button"
            aria-pressed={lang === "ru"}
            onClick={() => setLang("ru")}
          >
            RU
          </button>
        </div>
      </div>
    </nav>
  );
}
