import teamImg from "../assets/images/team.jpg";

export default function TeamSection({ t }) {
  return (
    <section className="team">
      <img src={teamImg} alt="Lume studio" width="104" height="104" />
      <div>
        <h2>{t.th}</h2>
        <p className="sub" style={{ margin: 0 }}>
          {t.ts}
        </p>
      </div>
    </section>
  );
}
