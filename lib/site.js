// Edite aqui os dados do escritório. Todo o site usa estas informações.
export const site = {
  nome: "Almeida & Duarte",
  nomeCompleto: "Almeida & Duarte Advogados",
  descricao:
    "Escritório de advocacia com atuação em 13 áreas do direito. Atendimento personalizado e estratégia jurídica sob medida.",
  endereco: "Av. Presidente Vargas, 2000, sala 703, Centro, Rio de Janeiro – RJ",
  telefone: "(21) 3500-4872",
  email: "contato@almeidaeduarte.adv.br",
  horario: "Segunda a sexta, 9h às 18h",
  whatsapp: "5521998714520", // DDI + DDD + número, só dígitos
  whatsappExibicao: "(21) 99871-4520",
  mensagemWhatsapp: "Olá! Gostaria de agendar uma consulta.",
};

export const numeros = [
  { valor: "40+", rotulo: "anos de experiência" },
  { valor: "13", rotulo: "áreas do direito" },
  { valor: "5.000+", rotulo: "clientes atendidos" },
  { valor: "98%", rotulo: "de clientes satisfeitos" },
];

export const areas = [
  ["Direito Civil", "Contratos, responsabilidade civil e obrigações."],
  ["Direito de Família", "Divórcio, guarda, pensão e inventários."],
  ["Direito Trabalhista", "Defesa de empresas e de trabalhadores."],
  ["Direito Penal", "Defesa criminal em todas as fases."],
  ["Direito Empresarial", "Societário, contratos e recuperação de empresas."],
  ["Direito Tributário", "Planejamento fiscal e defesa em autuações."],
  ["Direito Previdenciário", "Aposentadorias, benefícios e revisões."],
  ["Direito do Consumidor", "Reparação de danos e defesa de direitos."],
  ["Direito Imobiliário", "Compra, venda, locação e usucapião."],
  ["Direito Administrativo", "Licitações, concursos e contratos públicos."],
  ["Direito Digital", "LGPD, crimes virtuais e proteção de dados."],
  ["Direito Ambiental", "Licenciamento, compliance e defesa."],
  ["Direito Médico e da Saúde", "Planos de saúde e erro médico."],
].map(([titulo, texto]) => ({ titulo, texto }));

export const etapas = [
  { titulo: "Consulta inicial", texto: "Ouvimos seu caso e esclarecemos suas dúvidas, presencialmente ou online." },
  { titulo: "Estratégia", texto: "Montamos um plano de ação com prazos, custos e riscos explicados com clareza." },
  { titulo: "Acompanhamento", texto: "Você recebe atualizações constantes e fala diretamente com o advogado responsável." },
];
