// Regras de validação do formulário (mensagens em português).
export function mascaraTelefone(valor) {
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length > 10) return d.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  if (d.length > 6) return d.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
  if (d.length > 2) return d.replace(/(\d{2})(\d{0,5})/, "($1) $2");
  return d ? `(${d}` : "";
}

export const validadores = {
  nome(v) {
    const t = v.trim().replace(/\s+/g, " ");
    if (!t) return "Informe seu nome.";
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' .-]+$/.test(t)) return "Use apenas letras no nome.";
    if (t.length < 3 || t.split(" ").length < 2) return "Digite nome e sobrenome.";
  },
  email(v) {
    const t = v.trim();
    if (!t) return "Informe seu e-mail.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)) return "Digite um e-mail válido, como nome@dominio.com.br.";
  },
  telefone(v) {
    const d = v.replace(/\D/g, "");
    if (!d) return "Informe seu telefone com DDD.";
    if (d.length < 10) return "Digite o DDD e o número completo.";
    if (Number(d.slice(0, 2)) < 11) return "DDD inválido.";
    if (d.length === 11 && d[2] !== "9") return "Celular deve começar com 9 depois do DDD.";
    if (/^(\d)\1+$/.test(d)) return "Número de telefone inválido.";
  },
  area(v) {
    if (!v) return "Selecione a área do direito.";
  },
  mensagem(v) {
    const t = v.trim();
    if (t.length < 10) return "Descreva seu caso com pelo menos 10 caracteres.";
    if (t.length > 1000) return "Use no máximo 1000 caracteres.";
  },
};

export const campos = Object.keys(validadores);
