"use client";
import { useRef, useState } from "react";
import { site } from "@/lib/site";
import { validadores, mascaraTelefone, campos } from "@/lib/validacao";

const areas = ["Civil", "Família", "Trabalhista", "Penal", "Empresarial", "Tributário", "Outra"];
const inicial = { nome: "", email: "", telefone: "", area: "", mensagem: "", site: "" };

export default function ContactForm() {
  const [v, setV] = useState(inicial);
  const [erros, setErros] = useState({}); // só tem a chave depois que o campo foi "tocado"
  const [estado, setEstado] = useState("idle"); // idle | enviando | enviado | erro
  const refs = useRef({});

  const validar = (c, valor) => validadores[c](valor) || "";

  function onChange(e) {
    const { name } = e.target;
    const valor = name === "telefone" ? mascaraTelefone(e.target.value) : e.target.value;
    setV((p) => ({ ...p, [name]: valor }));
    if (erros[name] !== undefined) setErros((p) => ({ ...p, [name]: validar(name, valor) }));
    if (estado === "enviado" || estado === "erro") setEstado("idle");
  }

  function onBlur(e) {
    const { name } = e.target;
    if (name in validadores) setErros((p) => ({ ...p, [name]: validar(name, v[name]) }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (estado === "enviando") return;
    const novos = Object.fromEntries(campos.map((c) => [c, validar(c, v[c])]));
    setErros(novos);
    const primeiro = campos.find((c) => novos[c]);
    if (primeiro) return refs.current[primeiro]?.focus();

    // Campo oculto "site": se vier preenchido é robô, finge sucesso e não envia.
    if (v.site) { setV(inicial); setErros({}); return setEstado("enviado"); }

    setEstado("enviando");
    try {
      // TODO: troque pela chamada real, por exemplo:
      // const r = await fetch("/api/contato", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      // if (!r.ok) throw new Error();
      await new Promise((r) => setTimeout(r, 600));
      setV(inicial);
      setErros({});
      setEstado("enviado");
    } catch {
      setEstado("erro");
    }
  }

  const p = (c) => ({
    name: c,
    value: v[c],
    onChange,
    onBlur,
    ref: (el) => (refs.current[c] = el),
    "aria-label": c,
    "aria-invalid": erros[c] ? "true" : undefined,
    "aria-describedby": erros[c] ? `${c}-erro` : undefined,
  });
  const Erro = ({ c }) => erros[c] ? <small className="err" id={`${c}-erro`} role="alert">{erros[c]}</small> : null;

  return (
    <form className="f" onSubmit={onSubmit} noValidate>
      <div className="fld">
        <input {...p("nome")} aria-label="Nome completo" placeholder="Nome completo" autoComplete="name" />
        <Erro c="nome" />
      </div>
      <div className="fld">
        <input {...p("email")} aria-label="E-mail" type="email" placeholder="E-mail" autoComplete="email" inputMode="email" />
        <Erro c="email" />
      </div>
      <div className="fld">
        <input {...p("telefone")} aria-label="Telefone com DDD" type="tel" placeholder="Telefone com DDD" autoComplete="tel" inputMode="tel" />
        <Erro c="telefone" />
      </div>
      <div className="fld">
        <select {...p("area")} aria-label="Área do direito">
          <option value="" disabled>Área do direito</option>
          {areas.map((a) => <option key={a}>{a}</option>)}
        </select>
        <Erro c="area" />
      </div>
      <div className="fld">
        <textarea {...p("mensagem")} aria-label="Mensagem" rows={4} maxLength={1000} placeholder="Conte brevemente seu caso" />
        <Erro c="mensagem" />
      </div>
      <input className="hp" name="site" value={v.site} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" type="submit" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando..." : "Enviar mensagem"}
      </button>
      {estado === "enviado" && <p className="ok" role="status">Mensagem enviada! Entraremos em contato em breve.</p>}
      {estado === "erro" && <p className="err" role="alert">Não foi possível enviar. Tente novamente ou fale pelo WhatsApp.</p>}
      <p className="nota">Os dados enviados são usados apenas para retorno do contato por {site.nome}.</p>
    </form>
  );
}
