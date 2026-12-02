import { useEffect, useRef } from "react";

export default function DoneModal({ t, text, onClose }) {
  const closeRef = useRef(null);
  const open = Boolean(text);

  useEffect(() => {
    if (open && closeRef.current) {
      closeRef.current.focus();
    }
  }, [open]);

  return (
    <div
      className={open ? "sheet on" : "sheet"}
      id="done"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dt"
    >
      <div className="card">
        <h3 id="dt">{t.dh}</h3>
        <p id="dtxt">{text}</p>
        <p style={{ color: "var(--mut)", fontSize: "14px" }}>{t.dn}</p>
        <button
          ref={closeRef}
          className="cta"
          id="close"
          type="button"
          style={{ marginTop: "18px" }}
          onClick={onClose}
        >
          {t.cl}
        </button>
      </div>
    </div>
  );
}
