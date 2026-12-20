/* =========================================================
   ModZone SAn — js/data.js
   Dados do site. Adicione mods reais ao array "mods".
   ========================================================= */

window.MODZONE = {
  site: {
    nome: "ModZone SAn",
    youtube: "https://www.youtube.com/",
    email: "contato@modzonesan.dev",
    versao: "1.0.0",
    heroImage: ""
  },

  categorias: [
    { id: "todos", nome: "Todos" },
    { id: "mapas", nome: "Mapas & Favelas" },
    { id: "carros", nome: "Carros & Motos" },
    { id: "skins", nome: "Skins & Peds" },
    { id: "scripts", nome: "Scripts CLEO/MoonLoader" },
    { id: "audio", nome: "Áudio & Gráficos" }
  ],

  mods: [
    {
      id: "motoapp-brasil",
      nome: "MotoApp Brasil",
      categoria: "scripts",
      versao: "1.0",
      compatibilidade: "PC",
      capa: "./img/motoapp-brasil.jpg?v=1280",
      resumo: "Sistema de corridas de moto com embarques, destinos, pagamento por distância e embarque automático.",
      descricao: "Mod de corridas de moto para GTA San Andreas. A imagem informa 76 locais de embarque, 117 destinos, pagamento por distância e embarque automático.",
      requisitos: ["GTA San Andreas para PC"],
      instalacao: [],
      download: "https://drive.google.com/file/d/16Q2EdUX12xM5tEUG_t4b2FXqnPNNey2L/view",
      destaque: true,
      novo: true
    }
  ]
};
