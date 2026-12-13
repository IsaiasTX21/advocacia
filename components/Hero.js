import { numeros } from "@/lib/site";

export default function Hero() {
  return (
    <>
      <div className="hero" id="inicio">
        <div className="wrap">
          <div className="eyebrow">Advocacia e consultoria jurídica</div>
          <h1>Estratégia jurídica com tradição e atendimento próximo.</h1>
          <p>
            Mais de quatro décadas defendendo os interesses de pessoas e empresas com ética,
            clareza e foco em resultado.
          </p>
          <div className="cta">
            <a className="btn" href="#contato">Agendar consulta</a>
            <a className="btn ghost" href="#areas">Conheça as áreas</a>
          </div>
        </div>
      </div>
      <div className="stats">
        <div className="wrap stats-grid">
          {numeros.map((n) => (
            <div className="stat" key={n.rotulo}>
              <b>{n.valor}</b>
              <span>{n.rotulo}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
