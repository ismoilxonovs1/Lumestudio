import { useState } from "react";
import { C, S } from "../data/services";
import { fmt } from "../services/format";

export default function ServicesSection({ t, k, onSelectService }) {
  const [openMap, setOpenMap] = useState({ 0: true });

  const handleToggle = (ci, isOpen) => {
    setOpenMap((prev) => ({ ...prev, [ci]: isOpen }));
  };

  return (
    <section id="services">
      <h2>{t.sh}</h2>
      <p className="sub">{t.ss}</p>
      <div id="svcList">
        {C.map((c, ci) => (
          <details
            key={c[0]}
            open={Boolean(openMap[ci])}
            onToggle={(e) => handleToggle(ci, e.currentTarget.open)}
          >
            <summary>{c[k]}</summary>
            {S.map((x, i) =>
              x[5] === ci ? (
                <button
                  key={`${ci}-${i}`}
                  className="row"
                  type="button"
                  onClick={() => onSelectService(i, ci)}
                >
                  <b>{x[k]}</b>
                  <div className="price">{x[6] || fmt(x[4])}</div>
                </button>
              ) : null
            )}
            {c[2 + k] ? <p className="note">{c[2 + k]}</p> : null}
          </details>
        ))}
      </div>
    </section>
  );
}
