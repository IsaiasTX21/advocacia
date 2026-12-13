import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import { site, areas, etapas } from "@/lib/site";

export default function Home() {
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.mensagemWhatsapp)}`;
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section id="sobre">
          <div className="wrap about">
            <div>
              <div className="eyebrow">O escritório</div>
              <h2 className="title">Tradição que se renova a cada caso.</h2>
              <p>Somos um escritório de advocacia full service, com equipe multidisciplinar e atendimento personalizado. Cada cliente recebe uma análise individual e um plano de ação objetivo, sem juridiquês.</p>
              <p>Atuamos de forma consultiva e contenciosa, em todas as instâncias, sempre com transparência sobre prazos, custos e riscos.</p>
            </div>
            <div className="card">
              <h3>Nossa missão</h3>
              <p>Oferecer soluções jurídicas seguras e eficientes, protegendo patrimônio, direitos e a tranquilidade de quem confia em nosso trabalho.</p>
            </div>
          </div>
        </section>

        <section id="areas" className="areas">
          <div className="wrap">
            <div className="eyebrow">Áreas de atuação</div>
            <h2 className="title">Atuação completa em 13 áreas.</h2>
            <p className="lead">Do cidadão à grande empresa: assessoria preventiva e defesa em processos judiciais e administrativos.</p>
            <div className="grid">
              {areas.map((a) => (
                <div className="area" key={a.titulo}>
                  <i />
                  <h3>{a.titulo}</h3>
                  <p>{a.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="como">
          <div className="wrap">
            <div className="eyebrow">Como atuamos</div>
            <h2 className="title">Simples, claro e acompanhado de perto.</h2>
            <p className="lead">Um processo transparente do primeiro contato até a solução do caso.</p>
            <div className="steps">
              {etapas.map((e, i) => (
                <div className="step" key={e.titulo}>
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <h3>{e.titulo}</h3>
                  <p>{e.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="contact">
          <div className="wrap two">
            <div className="info">
              <div className="eyebrow">Contato</div>
              <h2 className="title">Vamos conversar sobre o seu caso.</h2>
              <p className="lead">Envie sua mensagem e retornamos em até um dia útil.</p>
              <p><small>Endereço</small>{site.endereco}</p>
              <p><small>Telefone</small>{site.telefone}</p>
              <p><small>WhatsApp</small>{site.whatsappExibicao}</p>
              <p><small>E-mail</small>{site.email}</p>
              <p><small>Horário</small>{site.horario}</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="wrap">© {new Date().getFullYear()} {site.nomeCompleto}. Todos os direitos reservados.</div>
      </footer>
      <a className="wa" href={wa} target="_blank" rel="noopener noreferrer">💬 Fale pelo WhatsApp</a>
    </>
  );
}
