import { M } from "../data/masters";

export default function MastersSection({ t, k, onSelectMaster }) {
  return (
    <section>
      <h2>{t.mh}</h2>
      <p className="sub">{t.ms}</p>
      <div className="masters" id="mList">
        {M.slice(1).map((x, idx) => {
          const masterIndex = idx + 1;
          return (
            <div className="m" key={x[0]}>
              <div className="av">{x[k][0]}</div>
              <b>{x[k]}</b>
              <span>{x[2 + k]}</span>
              <button
                className="mb"
                type="button"
                onClick={() => onSelectMaster(masterIndex)}
              >
                {t.go}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
