import { useMemo, useState } from "react";
import { MO, WD } from "../data/i18n";
import { M } from "../data/masters";
import { T } from "../data/schedule";
import { C, S } from "../data/services";
import { fmt } from "../services/format";
import { sendBookingData } from "../services/telegram";

function busy(di, mi, ti) {
  return (di * 7 + mi * 5 + ti * 3) % 4 === 0;
}

function ChipGroup({ items, activeIndex, onSelect, isDisabled }) {
  return (
    <div className="chips">
      {items.map((label, idx) => {
        const disabled = isDisabled ? isDisabled(idx) : false;
        return (
          <button
            key={`${idx}-${label}`}
            type="button"
            className="chip"
            aria-pressed={activeIndex === idx}
            disabled={disabled}
            onClick={() => onSelect(idx)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default function BookingForm({
  t,
  lang,
  k,
  st,
  setSt,
  name,
  setName,
  phone,
  setPhone,
  onDone,
}) {
  const [err, setErr] = useState("");

  const days = useMemo(() => {
    const arr = [];
    const n = new Date();
    for (let i = 0; i < 7; i++) {
      arr.push(new Date(n.getFullYear(), n.getMonth(), n.getDate() + i));
    }
    return arr;
  }, []);

  const dl = (d) => `${d.getDate()} ${MO[lang][d.getMonth()]}`;

  const effectiveTime =
    st.t !== null && st.d !== null && st.m !== null && busy(st.d, st.m, st.t)
      ? null
      : st.t;

  const summaryParts = [];
  if (st.s !== null) {
    summaryParts.push(`${S[st.s][k]}, ${fmt(S[st.s][4])}${t.som}`);
  }
  if (st.m !== null) {
    summaryParts.push(M[st.m][k]);
  }
  if (st.d !== null) {
    summaryParts.push(dl(days[st.d]));
  }
  if (effectiveTime !== null) {
    summaryParts.push(T[effectiveTime]);
  }

  const handleSubmit = () => {
    let nextErr = "";
    if (st.s === null) nextErr = t.e[0];
    else if (st.m === null) nextErr = t.e[1];
    else if (st.d === null) nextErr = t.e[2];
    else if (effectiveTime === null) nextErr = t.e[3];
    else if (name.trim().length < 2) nextErr = t.e[4];
    else if (phone.replace(/\D/g, "").length < 9) nextErr = t.e[5];

    setErr(nextErr);
    if (nextErr) return;

    const d = days[st.d];
    const ymd = `${d.getFullYear()}-${("0" + (d.getMonth() + 1)).slice(-2)}-${(
      "0" + d.getDate()
    ).slice(-2)}`;

    const sentToTelegram = sendBookingData({
      service: S[st.s][0],
      price: S[st.s][4],
      master: M[st.m][0],
      date: ymd,
      time: T[effectiveTime],
      name: name.trim(),
      phone: phone.trim(),
      lang,
    });

    if (sentToTelegram) return;

    onDone(
      t.ok(
        name.trim(),
        S[st.s][k],
        dl(d),
        T[effectiveTime],
        M[st.m][k]
      )
    );
  };

  const categoryServices = S.map((x, i) => ({ item: x, index: i })).filter(
    ({ item }) => item[5] === st.c
  );

  return (
    <section id="book">
      <h2>{t.bh}</h2>
      <p className="sub">{t.bs}</p>
      <div className="panel">
        <div className="step">
          <p>{t.s0}</p>
          <ChipGroup
            items={C.map((c) => c[k])}
            activeIndex={st.c}
            onSelect={(idx) => setSt((prev) => ({ ...prev, c: idx, s: null }))}
          />
        </div>

        <div className="step">
          <p>{t.s1}</p>
          <div className="chips" id="cSvc">
            {categoryServices.map(({ item, index }) => (
              <button
                key={index}
                type="button"
                className="chip"
                aria-pressed={st.s === index}
                onClick={() => setSt((prev) => ({ ...prev, s: index }))}
              >
                {item[k]}
              </button>
            ))}
          </div>
        </div>

        <div className="step">
          <p>{t.s2}</p>
          <ChipGroup
            items={M.map((m) => m[k])}
            activeIndex={st.m}
            onSelect={(idx) => setSt((prev) => ({ ...prev, m: idx }))}
          />
        </div>

        <div className="step">
          <p>{t.s3}</p>
          <ChipGroup
            items={days.map(
              (d, i) => `${i === 0 ? t.today : WD[lang][d.getDay()]} ${d.getDate()}`
            )}
            activeIndex={st.d}
            onSelect={(idx) => setSt((prev) => ({ ...prev, d: idx }))}
          />
        </div>

        <div className="step">
          <p>{t.s4}</p>
          <ChipGroup
            items={T}
            activeIndex={effectiveTime}
            isDisabled={(ti) => st.d === null || st.m === null || busy(st.d, st.m, ti)}
            onSelect={(idx) => setSt((prev) => ({ ...prev, t: idx }))}
          />
        </div>

        <input
          id="nm"
          autoComplete="name"
          placeholder={t.nm}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          id="ph"
          inputMode="tel"
          autoComplete="tel"
          placeholder={t.ph}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <div className="sum" id="sum">
          {summaryParts.join(", ")}
        </div>
        <div className="err" id="err" role="alert">
          {err}
        </div>
        <button className="cta" id="go" type="button" onClick={handleSubmit}>
          {t.go}
        </button>
      </div>
    </section>
  );
}
