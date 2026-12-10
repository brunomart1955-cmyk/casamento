/* =========================================================
   CONFIGURAÇÕES DO CASAMENTO — edite aqui os dados do casal
   ========================================================= */
const CASAMENTO = {
  noivo: "Bruno",
  noiva: "Lavínia",
  data: "2027-08-07T09:00:00",          // ano-mês-diaThora:minuto
  whatsapp: "5527999999999",            // TROCAR: DDI + DDD + número, só números (recebe as confirmações)
  chavesPix: [                          // chaves Pix para os presentes
    { tipo: "E-mail",  chave: "santoslavinia490@gmail.com" },
    { tipo: "Celular", chave: "27995839697", exibir: "(27) 99583-9697" },
  ],
  nomePix: "Lavínia Santos",            // nome do titular (como aparece no banco)
};

/* Lista de presentes simbólicos — adicione, remova ou edite à vontade.
   icone: um emoji OU o caminho de uma imagem (ex: "img/jantar.jpg")
   categoria: usada nos filtros da página de presentes */
const PRESENTES = [
  { nome: "Jantar romântico",        valor: 150, icone: "🍷", categoria: "Lua de mel" },
  { nome: "Almoço romântico",        valor: 150, icone: "🍽️", categoria: "Lua de mel" },
  { nome: "Bistrô Saldanha",         valor: 100, icone: "🥂", categoria: "Lua de mel" },
  { nome: "Passeio de barco",        valor: 200, icone: "⛵", categoria: "Lua de mel" },
  { nome: "Diária no hotel",         valor: 400, icone: "🏨", categoria: "Lua de mel" },
  { nome: "Passagem aérea",          valor: 800, icone: "✈️", categoria: "Lua de mel" },
  { nome: "Café da manhã especial",  valor: 50,  icone: "🥐", categoria: "Lua de mel" },
  { nome: "Day spa para o casal",    valor: 350, icone: "💆", categoria: "Lua de mel" },
  { nome: "Plantinha para a casa nova", valor: 25, icone: "🪴", categoria: "Lar" },
  { nome: "Primeira compra do mês do casal", valor: 100, icone: "🛒", categoria: "Lar" },
  { nome: "Cota de pizza da semana", valor: 60,  icone: "🍕", categoria: "Divertidos" },
  { nome: "Cinema em casal",         valor: 100, icone: "🎬", categoria: "Divertidos" },
  { nome: "Sorvete em casal na praia", valor: 30, icone: "🍦", categoria: "Divertidos" },
  { nome: "Airfryer",                valor: 270, icone: "🍟", categoria: "Eletrodomésticos" },
  { nome: "Micro-ondas",             valor: 500, icone: "📟", categoria: "Eletrodomésticos" },
  { nome: "Máquina de lavar",        valor: 600, icone: "🧺", categoria: "Eletrodomésticos" },
  { nome: "Geladeira",               valor: 1000, icone: "🧊", categoria: "Eletrodomésticos" },
];
