/* =========================================================
   ModZone SAn — js/data.js
   Lista de mods em formato de array de objetos.
   Para adicionar/editar um mod, altere apenas este arquivo.
   ========================================================= */

window.MODZONE = {
  site: {
    nome: "ModZone SAn",
    discord: "https://discord.com/",
    youtube: "https://www.youtube.com/",
    email: "contato@modzonesan.dev",
    versao: "1.0.0",
    /* Imagem do card de destaque (16:9). Ex.: "./img/hero.webp" */
    heroImage: ""
  },

  /* Categorias do catálogo.
     A propriedade "id" é usada pelo filtro e precisa ser única. */
  categorias: [
    { id: "todos", nome: "Todos" },
    { id: "mapas", nome: "Mapas & Favelas" },
    { id: "carros", nome: "Carros & Motos" },
    { id: "skins", nome: "Skins & Peds" },
    { id: "scripts", nome: "Scripts CLEO/MoonLoader" },
    { id: "audio", nome: "Áudio & Gráficos" }
  ],

  /* Array de mods.
     Campos:
     id ........... identificador único (minúsculas, sem espaços/acentos)
     nome ......... título do mod
     categoria .... id de uma das categorias acima
     versao ....... versão do pacote
     tamanho ...... tamanho do arquivo (ex.: "12,8 MB")
     compatibilidade .. badge do card (ex.: "PC / ModLoader")
     capa ......... caminho relativo da capa (vazio = placeholder neutro)
     resumo ....... texto curto do card
     descricao .... texto completo do modal
     requisitos ... array de requisitos
     instalacao ... array de passos
     download ..... URL do .zip (vazio = download em modo demonstração)
     destaque ..... prioriza o mod na ordenação "Destaques" e no hero
     novo ......... mostra o badge "Novo"
  */
  mods: [
    {
      id: "favela-los-santos",
      nome: "Favela Los Santos",
      categoria: "mapas",
      versao: "1.2.0",
      tamanho: "48,6 MB",
      compatibilidade: "PC / ModLoader",
      capa: "",
      resumo: "Substitui as ruas de Los Santos por uma favela densa, com becos, telhados e palmeiras.",
      descricao: "O Favela Los Santos transforma a região de Grove Street em um bairro denso e reconhecível: becos apertados, telhados de folha, lonas esticadas, palmeiras e um skyline que mistura a cultura brasileira com a San Andreas dos anos 90. O mapa é feito com MODs de terrenos e pode ser ativado pelo ModLoader sem alterar o save. Compatível com outras trocas de mapa enquanto os arquivos de data não se sobrepõem.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "ModLoader 0.38 ou superior", "CLEO 4.4 (opcional)"],
      instalacao: ["Extraia o arquivo .zip para uma pasta temporária.", "Copie a pasta data/ para a pasta de instalação do GTA SA.", "Ative o mod na aba Mods do ModLoader e inicie o jogo."],
      download: "",
      destaque: true,
      novo: true
    },
    {
      id: "interior-da-provincia",
      nome: "Interior da Província",
      categoria: "mapas",
      versao: "0.9.1",
      tamanho: "31,2 MB",
      compatibilidade: "PC / ModLoader",
      capa: "",
      resumo: "Ruas rurais, plantações e caminhos de terra para a Província do GTA SA.",
      descricao: "O Interior da Província substitui as ruas periféricas por um mapa rural com plantações, cercas de madeira, caminhos de terra e pequenos povoados. O objetivo é dar mais variedade aos trajetos entre Los Santos e San Fierro sem alterar o mapa principal. Ideal para quem quer explorar os cantos menos usados do jogo.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "ModLoader 0.38 ou superior"],
      instalacao: ["Baixe e extraia o .zip.", "Copie os arquivos de mapa para a pasta data do jogo.", "Ative o mod no ModLoader e teste no save principal."],
      download: "",
      destaque: false,
      novo: false
    },
    {
      id: "skyline-de-san-andreas",
      nome: "Skyline de San Andreas",
      categoria: "mapas",
      versao: "1.0.0",
      tamanho: "55,0 MB",
      compatibilidade: "PC / ModLoader",
      capa: "",
      resumo: "Skyline noturno com prédios, letreiros e iluminação urbana em HD.",
      descricao: "O Skyline de San Andreas adiciona uma camada noturna ao mapa: prédios com janelas acesas, letreiros luminosos e iluminação urbana em HD. Funciona melhor com o mod de gráficos e não altera a jogabilidade. Recomendado para quem quer screenshots com cara de jogo de rua.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "ModLoader 0.38 ou superior", "Placa de vídeo com 2 GB de memória"],
      instalacao: ["Extraia o pacote na pasta do jogo.", "Ative o mod no ModLoader.", "Configure a qualidade de gráficos no jogo para média ou alta."],
      download: "",
      destaque: false,
      novo: true
    },
    {
      id: "fusca-1974",
      nome: "Fusca 1974 BR",
      categoria: "carros",
      versao: "2.0.3",
      tamanho: "12,8 MB",
      compatibilidade: "PC / CLEO",
      capa: "",
      resumo: "O clássico Fusca 1974 com rodas, pintura e som de escapamento para o GTA SA.",
      descricao: "O Fusca 1974 BR traz o modelo clássico com pintura customizável, rodas de liga, interior detalhado e som de escapamento adaptado. O carro substitui um modelo existente do jogo e funciona com CLEO para habilitar o som original. Compatível com ModLoader para ativar e desativar sem mexer nos arquivos.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "CLEO 4.4", "ModLoader (opcional)"],
      instalacao: ["Extraia o .zip na pasta do jogo.", "Coloque o carro na pasta models e o som na pasta audio.", "Ative o script CLEO ou o mod no ModLoader."],
      download: "",
      destaque: true,
      novo: false
    },
    {
      id: "motos-da-zona-leste",
      nome: "Motos da Zona Leste",
      categoria: "carros",
      versao: "1.0.5",
      tamanho: "9,4 MB",
      compatibilidade: "PC / ModLoader",
      capa: "",
      resumo: "Pack de motos urbanas com pintura brasileira para rodar pela Zona Leste.",
      descricao: "Pack com quatro motos urbanas, pinturas inspiradas na Zona Leste e som de escapamento adaptado. As motos substituem modelos existentes e podem ser ativadas pelo ModLoader. Não requer CLEO, mas funciona melhor com o mod de som 3D.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "ModLoader 0.38 ou superior"],
      instalacao: ["Extraia o .zip para a pasta do jogo.", "Ative o mod na aba Mods do ModLoader.", "Inicie o jogo e teste as motos no garage."],
      download: "",
      destaque: false,
      novo: false
    },
    {
      id: "skins-de-rua-sp",
      nome: "Skins de Rua SP",
      categoria: "skins",
      versao: "1.1.0",
      tamanho: "24,7 MB",
      compatibilidade: "PC / ModLoader",
      capa: "",
      resumo: "Skins de rua inspiradas em São Paulo: bonés, jaquetas e roupas de bairro.",
      descricao: "Skins de rua inspiradas em São Paulo, com bonés, jaquetas de sarja, camisas e roupas de bairro. O pack substitui peds comuns e pode ser ativado pelo ModLoader. Ideal para dar uma cara brasileira ao jogo sem mexer no enredo.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "ModLoader 0.38 ou superior"],
      instalacao: ["Extraia o .zip na pasta do jogo.", "Ative o mod no ModLoader.", "Inicie o jogo e procure os peds nas ruas."],
      download: "",
      destaque: true,
      novo: true
    },
    {
      id: "peds-do-bairro-alto",
      nome: "Peds do Bairro Alto",
      categoria: "skins",
      versao: "0.8.2",
      tamanho: "18,1 MB",
      compatibilidade: "PC / ModLoader",
      capa: "",
      resumo: "Personagens com vestimenta de bairro, chains e bonés para o GTA SA.",
      descricao: "Pack de personagens com vestimenta de bairro, chains, bonés e roupas de verão. Os peds ficam nas ruas e em pontos de encontro da cidade. O pack não altera veículos nem scripts e pode ser combinado com outras skins de rua.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "ModLoader 0.38 ou superior"],
      instalacao: ["Extraia o .zip na pasta do jogo.", "Ative o pack no ModLoader.", "Teste os novos peds em Los Santos."],
      download: "",
      destaque: false,
      novo: false
    },
    {
      id: "menu-br-moonloader",
      nome: "Menu BR (MoonLoader)",
      categoria: "scripts",
      versao: "3.1.0",
      tamanho: "2,1 MB",
      compatibilidade: "PC / MoonLoader",
      capa: "",
      resumo: "Menu de scripts em português para ativar cheats e mods pelo jogo.",
      descricao: "Menu de scripts em português roda pelo MoonLoader e permite ativar cheats, módulos e atalhos sem abrir o console. O menu é leve, funciona no save principal e pode ser personalizado pelo arquivo de configuração.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "MoonLoader 0.28 ou superior", "CLEO 4.4 (opcional)"],
      instalacao: ["Instale o MoonLoader na pasta do jogo.", "Copie a pasta scripts para moonloader/scripts.", "Abra o jogo e pressione a tecla definida no config."],
      download: "",
      destaque: false,
      novo: true
    },
    {
      id: "cleo-noclip-teleporte",
      nome: "CLEO Noclip & Teleporte",
      categoria: "scripts",
      versao: "1.4.0",
      tamanho: "1,3 MB",
      compatibilidade: "PC / CLEO",
      capa: "",
      resumo: "Script CLEO para voar, teleportar e pular entre mapa e save.",
      descricao: "Script CLEO com noclip, teleporte para pontos do mapa e pulo de save. Útil para testes e screenshots. Use com moderação: teleportes podem quebrar missões em andamento.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "CLEO 4.4"],
      instalacao: ["Instale o CLEO na pasta do jogo.", "Copie o .cs para cleo/scripts.", "Pressione a tecla de atalho configurada no script."],
      download: "",
      destaque: false,
      novo: false
    },
    {
      id: "funk-da-favela-pack",
      nome: "Funk da Favela (Pack)",
      categoria: "audio",
      versao: "1.0.0",
      tamanho: "64,9 MB",
      compatibilidade: "PC / ModLoader",
      capa: "",
      resumo: "Pack de funk e batidas brasileiras para rádios e carros do jogo.",
      descricao: "Pack de funk, batidas e ritmos brasileiros para rádios e carros do GTA SA. Cada faixa tem tags de categoria e pode ser ativada pelo ModLoader. Os arquivos são de domínio da comunidade; créditos aos autores originais.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "ModLoader 0.38 ou superior"],
      instalacao: ["Extraia o .zip para a pasta audio do jogo.", "Ative o pack no ModLoader.", "Abra o rádio do carro e teste as faixas."],
      download: "",
      destaque: false,
      novo: false
    },
    {
      id: "motor-e-som-3d",
      nome: "Motor & Som 3D",
      categoria: "audio",
      versao: "2.2.0",
      tamanho: "27,3 MB",
      compatibilidade: "PC / CLEO",
      capa: "",
      resumo: "Som de motor e ambiente 3D para carros, motos e ruas do jogo.",
      descricao: "Melhora o som de motor, motos e ambiente das ruas com camadas 3D e volume adaptativo. Funciona com CLEO e pode ser ativado ou desativado pelo ModLoader. Recomendado para quem quer uma experiência de som mais imersiva.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "CLEO 4.4", "Placa de som compatível com 3D"],
      instalacao: ["Instale o CLEO na pasta do jogo.", "Copie os arquivos de som para audio/scripts.", "Ative o script e teste o volume no menu de opções."],
      download: "",
      destaque: false,
      novo: false
    },
    {
      id: "graficos-urbanos-hd",
      nome: "Gráficos Urbanos HD",
      categoria: "audio",
      versao: "1.3.1",
      tamanho: "140,2 MB",
      compatibilidade: "PC / ModLoader",
      capa: "",
      resumo: "Texturas, iluminação e efeitos urbanos em HD para o GTA SA.",
      descricao: "Pacote de texturas, iluminação e efeitos urbanos em HD. Melhora a cara das ruas e das fachadas de Los Santos sem alterar a jogabilidade. Recomenda-se backup e teste em um save separado.",
      requisitos: ["GTA San Andreas v1.0 (PC)", "ModLoader 0.38 ou superior", "Placa de vídeo com 4 GB de memória"],
      instalacao: ["Faça backup da pasta textures do jogo.", "Extraia o .zip na pasta do jogo.", "Ative o mod no ModLoader e configure os gráficos em alta."],
      download: "",
      destaque: true,
      novo: false
    }
  ]
};
