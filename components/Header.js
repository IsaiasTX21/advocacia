import { site } from "@/lib/site";

export default function Header() {
  const [a, b] = site.nome.split(" & ");
  return (
    <header className="topo">
      <div className="wrap nav">
        <a className="logo" href="#inicio">
          {a} <span>&amp;</span> {b}
        </a>
        <nav aria-label="Principal">
          <a href="#sobre">O escritório</a>
          <a href="#areas">Áreas de atuação</a>
          <a href="#como">Como atuamos</a>
          <a href="#contato">Contato</a>
        </nav>
        <a className="btn" href="#contato">Fale conosco</a>
      </div>
    </header>
  );
}
