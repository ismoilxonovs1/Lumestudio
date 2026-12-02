import { R } from "../data/reviews";

export default function ReviewsSection({ t, k }) {
  return (
    <section>
      <h2>{t.rh}</h2>
      <p className="sub">{t.rs}</p>
      <div className="revs" id="revs">
        <div className="track">
          {R.map((x, idx) => (
            <div className="rev" key={`r-${idx}`}>
              <i>★★★★★</i>
              <p>{x[1 + k]}</p>
              <small>{x[0]}</small>
            </div>
          ))}
          {R.map((x, idx) => (
            <div className="rev" aria-hidden="true" key={`r-dup-${idx}`}>
              <i>★★★★★</i>
              <p>{x[1 + k]}</p>
              <small>{x[0]}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
