/* =========================================================
   ModZone SAn — js/script.js
   Renderização do catálogo, filtros, busca, modal e UI.
   ========================================================= */
(function () {
  "use strict";

  var data = window.MODZONE;
  if (!data) {
    console.error("ModZone: js/data.js não foi carregado.");
    return;
  }

  var site = data.site || {};
  var categorias = data.categorias || [];
  var mods = data.mods || [];

  var $ = function (sel, ctx) {
    return (ctx || document).querySelector(sel);
  };
  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  };

  /* ---------- Utilidades ---------- */
  function escapeHtml(valor) {
    return String(valor == null ? "" : valor)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizar(texto) {
    return String(texto)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function categoriaPorId(id) {
    for (var i = 0; i < categorias.length; i++) {
      if (categorias[i].id === id) return categorias[i];
    }
    return { id: id, nome: id };
  }

  function parseTamanho(valor) {
    var numero = parseFloat(String(valor).replace(",", "."));
    return isNaN(numero) ? 0 : numero;
  }

  function parseVersao(valor) {
    return String(valor).split(".").map(function (parte) {
      return parseInt(parte, 10) || 0;
    });
  }

  function compararVersao(a, b) {
    var va = parseVersao(a);
    var vb = parseVersao(b);
    for (var i = 0; i < 3; i++) {
      if (va[i] !== vb[i]) return vb[i] - va[i];
    }
    return 0;
  }

  function behaviorScroll() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  }

  function normalizarUrlDaPagina() {
    var hash = window.location.hash;
    var fragmento = hash;

    if (hash && hash !== "#") {
      var id;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch (e) {
        id = null;
      }
      if (id && document.getElementById(id)) fragmento = "";
    }

    var caminho = window.location.pathname.replace(/\/index\.html$/i, "/");
    if (caminho === window.location.pathname && fragmento === hash) return;

    window.history.replaceState(window.history.state, "", caminho + window.location.search + fragmento);
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;

    var id;
    try {
      id = decodeURIComponent(link.getAttribute("href").slice(1));
    } catch (error) {
      return;
    }
    var alvo = document.getElementById(id);
    if (!alvo) return;

    e.preventDefault();
    normalizarUrlDaPagina();

    if (link.classList.contains("skip-link")) {
      alvo.focus({ preventScroll: true });
    }
    if (alvo.id === "topo") {
      window.scrollTo({ top: 0, behavior: behaviorScroll() });
    } else {
      alvo.scrollIntoView({ behavior: behaviorScroll(), block: "start" });
    }
  });
  normalizarUrlDaPagina();

  /* ---------- Ícones (apenas UI) ---------- */
  var iconArrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var iconClose = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  var iconDownload = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>';
  var iconImage = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="1.5"></circle><path d="m4 18 5-5 4 4 3-3 4 4"></path></svg>';

  function coverMarkup(mod, eager) {
    if (mod.capa) {
      var loading = eager ? "" : ' loading="lazy" decoding="async"';
      return '<img src="' + escapeHtml(mod.capa) + '" alt="Capa do mod ' + escapeHtml(mod.nome) + '"' + loading + ' width="600" height="338">';
    }
    return '<div class="cover-placeholder" aria-hidden="true">' + iconImage + "<span>Capa do mod</span></div>";
  }

  /* ---------- Header, voltar ao topo ---------- */
  var header = $(".site-header");
  var toTop = $("#voltar-topo");

  function aoRolar() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (toTop) toTop.classList.toggle("is-visible", y > 600);
  }

  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: behaviorScroll() });
    });
  }

  /* ---------- Menu mobile ---------- */
  var menu = $("#menu");
  var menuToggle = $("#menu-toggle");

  function fecharMenu() {
    if (!menu) return;
    menu.classList.remove("is-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      if (!menu) return;
      var aberto = menu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", aberto ? "true" : "false");
      menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });
  }

  if (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) fecharMenu();
    });
  }

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1080) fecharMenu();
  });

  /* ---------- Link ativo no menu ---------- */
  var idsSecoes = ["inicio", "catalogo", "tutoriais", "sobre"];
  var secoes = idsSecoes.map(function (id) {
    return document.getElementById(id);
  }).filter(Boolean);
  var navLinks = $$(".nav-link");

  if ("IntersectionObserver" in window && secoes.length) {
    var observador = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
    secoes.forEach(function (secao) {
      observador.observe(secao);
    });
  }

  /* ---------- Catálogo ---------- */
  var estado = { categoria: "todos", busca: "", ordem: "destaques" };

  var grid = $("#mods-grid");
  var filtros = $("#filtros");
  var resultadosCount = $("#resultados-count");
  var resultsBar = $(".results-bar");
  var catalogToolbar = $(".catalog-toolbar");
  var limparBtn = $("#limpar-filtros");
  var emptyState = $("#empty-state");
  var emptyTitle = $("#empty-state h3");
  var emptyDescription = $("#empty-state p");
  var emptyClear = $("#empty-clear");
  var ordenacao = $("#ordenar");
  var buscaInput = $("#busca");
  var buscaResultados = $("#busca-resultados");
  var buscaWrap = $("#busca-wrap");

  function modsFiltrados() {
    var termo = normalizar(estado.busca.trim());

    var lista = mods.filter(function (mod) {
      if (estado.categoria !== "todos" && mod.categoria !== estado.categoria) return false;
      if (!termo) return true;
      var alvo = normalizar([
        mod.nome,
        mod.resumo,
        mod.descricao,
        categoriaPorId(mod.categoria).nome,
        mod.compatibilidade,
        mod.versao
      ].join(" "));
      return alvo.indexOf(termo) !== -1;
    });

    lista.sort(function (a, b) {
      if (estado.ordem === "nome") return a.nome.localeCompare(b.nome, "pt-BR");
      if (estado.ordem === "tamanho") return parseTamanho(a.tamanho) - parseTamanho(b.tamanho);
      if (estado.ordem === "versao") return compararVersao(a.versao, b.versao);

      var ad = a.destaque ? 0 : 1;
      var bd = b.destaque ? 0 : 1;
      if (ad !== bd) return ad - bd;
      return mods.indexOf(a) - mods.indexOf(b);
    });

    return lista;
  }

  function renderFiltros() {
    if (!filtros) return;

    filtros.innerHTML = categorias.map(function (cat) {
      var count = cat.id === "todos"
        ? mods.length
        : mods.filter(function (mod) { return mod.categoria === cat.id; }).length;
      var ativo = estado.categoria === cat.id;
      return '<button class="chip" type="button" data-cat="' + escapeHtml(cat.id) + '" aria-pressed="' + (ativo ? "true" : "false") + '">' +
        escapeHtml(cat.nome) + '<span class="chip-count">' + count + "</span></button>";
    }).join("");
  }

  function renderCatalogo(animar) {
    if (!grid) return;

    var lista = modsFiltrados();
    var catalogoVazio = mods.length === 0;
    grid.classList.toggle("no-anim", animar === false);

    grid.innerHTML = lista.map(function (mod, index) {
      var cat = categoriaPorId(mod.categoria);
      var versao = mod.versao
        ? '<span class="meta-item">v' + escapeHtml(mod.versao) + "</span>"
        : "";
      var tamanho = mod.tamanho
        ? '<span class="meta-dot" aria-hidden="true"></span><span class="meta-item">' + escapeHtml(mod.tamanho) + "</span>"
        : "";
      return '<article class="mod-card" role="button" tabindex="0" data-id="' + escapeHtml(mod.id) + '" style="--i:' + Math.min(index, 8) + '" aria-label="Ver detalhes de ' + escapeHtml(mod.nome) + '">' +
        '<div class="card-cover">' + coverMarkup(mod) + "</div>" +
        '<div class="card-body">' +
          '<div class="card-top">' +
            '<span class="badge">' + escapeHtml(cat.nome) + "</span>" +
            (mod.novo ? '<span class="badge badge-novo">Novo</span>' : "") +
          "</div>" +
          '<h3 class="card-title">' + escapeHtml(mod.nome) + "</h3>" +
          '<p class="card-resumo">' + escapeHtml(mod.resumo) + "</p>" +
          '<div class="card-meta">' +
            versao +
            tamanho +
            '<span class="badge badge-compat">' + escapeHtml(mod.compatibilidade) + "</span>" +
          "</div>" +
          '<div class="card-foot"><span>Ver detalhes</span>' + iconArrow + "</div>" +
        "</div>" +
      "</article>";
    }).join("");

    if (resultadosCount && !catalogoVazio) {
      var texto = "<strong>" + lista.length + "</strong> " + (lista.length === 1 ? "mod encontrado" : "mods encontrados");
      if (estado.busca.trim()) texto += " para “" + escapeHtml(estado.busca.trim()) + "”";
      resultadosCount.innerHTML = texto;
    }

    if (resultadosCount && catalogoVazio) resultadosCount.textContent = "";
    if (resultsBar) resultsBar.hidden = catalogoVazio;
    if (catalogToolbar) catalogToolbar.hidden = catalogoVazio;
    if (emptyTitle) emptyTitle.textContent = catalogoVazio ? "Nenhum mod cadastrado ainda" : "Nenhum mod encontrado";
    if (emptyDescription) {
      emptyDescription.textContent = catalogoVazio
        ? "Estamos preparando o catálogo. Os mods serão adicionados aqui em breve."
        : "Tente outra busca ou limpe os filtros para ver todo o catálogo.";
    }
    if (emptyClear) emptyClear.hidden = catalogoVazio;
    if (limparBtn) limparBtn.hidden = catalogoVazio || !(estado.categoria !== "todos" || estado.busca.trim() !== "");
    if (emptyState) emptyState.classList.toggle("is-visible", lista.length === 0);
    grid.hidden = lista.length === 0;
  }

  if (filtros) {
    filtros.addEventListener("click", function (e) {
      var botao = e.target.closest(".chip");
      if (!botao) return;
      var categoria = botao.getAttribute("data-cat");
      estado.categoria = categoria;
      renderFiltros();
      renderCatalogo();
      var novoBotao = filtros.querySelector('[data-cat="' + categoria + '"]');
      if (novoBotao) novoBotao.focus();
    });
  }

  if (ordenacao) {
    ordenacao.addEventListener("change", function () {
      estado.ordem = ordenacao.value;
      renderCatalogo(false);
    });
  }

  function limparFiltros() {
    estado.categoria = "todos";
    estado.busca = "";
    estado.ordem = "destaques";
    if (buscaInput) buscaInput.value = "";
    if (ordenacao) ordenacao.value = "destaques";
    if (buscaResultados) buscaResultados.hidden = true;
    renderFiltros();
    renderCatalogo();
    toast("Filtros limpos.");
  }

  if (limparBtn) limparBtn.addEventListener("click", limparFiltros);
  if (emptyClear) emptyClear.addEventListener("click", limparFiltros);

  if (grid) {
    grid.addEventListener("click", function (e) {
      var card = e.target.closest(".mod-card");
      if (card) abrirModal(card.getAttribute("data-id"));
    });

    grid.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var card = e.target.closest(".mod-card");
      if (!card) return;
      e.preventDefault();
      abrirModal(card.getAttribute("data-id"));
    });
  }

  /* ---------- Busca em tempo real ---------- */
  function resultadosBusca(termo) {
    var q = normalizar(termo.trim());
    if (!q) return [];
    return mods.filter(function (mod) {
      var alvo = normalizar([
        mod.nome,
        mod.resumo,
        categoriaPorId(mod.categoria).nome,
        mod.compatibilidade
      ].join(" "));
      return alvo.indexOf(q) !== -1;
    }).slice(0, 5);
  }

  function renderBusca() {
    if (!buscaResultados || !buscaInput) return;
    var valor = buscaInput.value.trim();

    if (!valor) {
      buscaResultados.hidden = true;
      return;
    }

    var lista = resultadosBusca(valor);
    var html = "";

    if (!lista.length) {
      html = '<p class="search-empty">Nenhum mod encontrado para “' + escapeHtml(valor) + "”.</p>";
    } else {
      html = lista.map(function (mod) {
        var thumb = mod.capa
          ? '<img src="' + escapeHtml(mod.capa) + '" alt="" width="40" height="30">'
          : '<span class="search-thumb" aria-hidden="true">' + escapeHtml(mod.nome.charAt(0)) + "</span>";
        return '<button class="search-item" type="button" data-id="' + escapeHtml(mod.id) + '">' +
          thumb +
          '<span class="si-text"><strong>' + escapeHtml(mod.nome) + "</strong><span>" +
          escapeHtml(categoriaPorId(mod.categoria).nome) + (mod.versao ? " · v" + escapeHtml(mod.versao) : "") + "</span></span>" +
          iconArrow +
        "</button>";
      }).join("");
      html += '<button class="search-foot" type="button" data-ver-todos>Ver todos os resultados no catálogo</button>';
    }

    buscaResultados.innerHTML = html;
    buscaResultados.hidden = false;
  }

  if (buscaInput) {
    buscaInput.addEventListener("input", function () {
      estado.busca = buscaInput.value;
      renderBusca();
      renderCatalogo(false);
    });

    buscaInput.addEventListener("focus", function () {
      if (buscaInput.value.trim()) renderBusca();
    });

    buscaInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        if (buscaResultados) buscaResultados.hidden = true;
        var alvo = document.getElementById("catalogo");
        if (alvo) alvo.scrollIntoView({ behavior: behaviorScroll(), block: "start" });
      } else if (e.key === "Escape") {
        if (buscaResultados) buscaResultados.hidden = true;
        buscaInput.blur();
      }
    });
  }

  if (buscaResultados) {
    buscaResultados.addEventListener("click", function (e) {
      var item = e.target.closest(".search-item");
      if (item) {
        abrirModal(item.getAttribute("data-id"));
        buscaResultados.hidden = true;
        return;
      }
      if (e.target.closest("[data-ver-todos]")) {
        buscaResultados.hidden = true;
        var alvo = document.getElementById("catalogo");
        if (alvo) alvo.scrollIntoView({ behavior: behaviorScroll(), block: "start" });
      }
    });
  }

  document.addEventListener("click", function (e) {
    if (buscaResultados && !buscaResultados.hidden && buscaWrap && !buscaWrap.contains(e.target)) {
      buscaResultados.hidden = true;
    }
    if (menu && menu.classList.contains("is-open") && !menu.contains(e.target) && menuToggle && !menuToggle.contains(e.target)) {
      fecharMenu();
    }
  });

  document.addEventListener("keydown", function (e) {
    var alvo = e.target;
    var digitando = alvo && (
      alvo.tagName === "INPUT" ||
      alvo.tagName === "TEXTAREA" ||
      alvo.tagName === "SELECT" ||
      alvo.isContentEditable
    );

    if (!digitando && e.key === "/") {
      e.preventDefault();
      if (buscaInput) {
        buscaInput.focus();
        buscaInput.select();
      }
    }

    if (!digitando && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (buscaInput) {
        buscaInput.focus();
        buscaInput.select();
      }
    }

    if (e.key === "Escape") {
      fecharMenu();
      if (buscaResultados) buscaResultados.hidden = true;
    }
  });

  /* ---------- Modal ---------- */
  var modal = $("#modal");
  var modalConteudo = $("#modal-conteudo");
  var ultimoFoco = null;
  var modAtual = null;
  var rotaCriadaPelaModal = false;
  var ignorarRotaAoFechar = false;
  var tituloOriginal = document.title;

  function slugDoMod(mod) {
    return mod.slug || mod.id;
  }

  function baseDoSite() {
    var base = $("base");
    if (base && base.href) return new URL(base.href).pathname;

    var caminho = window.location.pathname;
    if (/\/index\.html$/i.test(caminho)) return caminho.slice(0, caminho.lastIndexOf("/") + 1);
    if (caminho.charAt(caminho.length - 1) === "/") return caminho;
    if (caminho === "/modzone-san-site") return "/modzone-san-site/";
    return caminho.slice(0, caminho.lastIndexOf("/") + 1) || "/";
  }

  function modDaRotaAtual() {
    var base = baseDoSite();
    var caminho = window.location.pathname;
    if (caminho.indexOf(base) !== 0) return null;

    var slug = caminho.slice(base.length).replace(/^\/+|\/+$/g, "");
    if (!slug || slug.indexOf("/") !== -1) return null;
    try {
      slug = decodeURIComponent(slug).toLowerCase();
    } catch (e) {
      return null;
    }

    for (var i = 0; i < mods.length; i++) {
      if (String(slugDoMod(mods[i])).toLowerCase() === slug) return mods[i];
    }
    return null;
  }

  function urlDoMod(mod) {
    return baseDoSite() + encodeURIComponent(slugDoMod(mod));
  }

  function abrirModal(id, opcoes) {
    if (!modal || !modalConteudo) return;
    opcoes = opcoes || {};

    var mod = null;
    for (var i = 0; i < mods.length; i++) {
      if (mods[i].id === id) {
        mod = mods[i];
        break;
      }
    }
    if (!mod) return;

    var cat = categoriaPorId(mod.categoria);
    var requisitos = mod.requisitos || [];
    var instalacao = mod.instalacao || [];
    var detalhes = "";
    if (requisitos.length || instalacao.length) {
      detalhes = '<div class="modal-grid">' +
        (requisitos.length
          ? '<div class="modal-col"><h4>Requisitos</h4><ul class="req-list">' + requisitos.map(function (item) {
            return "<li>" + escapeHtml(item) + "</li>";
          }).join("") + "</ul></div>"
          : "") +
        (instalacao.length
          ? '<div class="modal-col"><h4>Como instalar</h4><ol class="install-steps">' + instalacao.map(function (passo) {
            return "<li>" + escapeHtml(passo) + "</li>";
          }).join("") + "</ol></div>"
          : "") +
        "</div>";
    }
    var linkDownloadDisponivel = typeof mod.download === "string" && /^https?:\/\//i.test(mod.download);
    var credito = mod.autor
      ? '<p class="modal-credit">Crédito: ' + escapeHtml(mod.autor) + "</p>"
      : "";
    if (!opcoes.skipUrl) {
      var url = urlDoMod(mod);
      if (opcoes.replaceUrl) {
        window.history.replaceState({ modId: mod.id }, "", url);
        rotaCriadaPelaModal = false;
      } else {
        window.history.pushState({ modId: mod.id }, "", url);
        rotaCriadaPelaModal = true;
      }
    }
    ultimoFoco = document.activeElement;
    modAtual = mod;
    document.title = mod.nome + " — ModZone SAn";

    modalConteudo.innerHTML =
      '<div class="modal-card">' +
        '<div class="modal-cover">' +
          coverMarkup(mod, true) +
          '<button class="modal-close" type="button" data-fechar aria-label="Fechar detalhes">' + iconClose + "</button>" +
        "</div>" +
        '<div class="modal-body">' +
          '<div class="modal-head">' +
            '<span class="badge badge-accent">' + escapeHtml(cat.nome) + "</span>" +
            '<h3 class="modal-title" id="modal-titulo">' + escapeHtml(mod.nome) + "</h3>" +
          "</div>" +
          '<div class="modal-meta">' +
            (mod.versao ? '<span class="meta-box"><span>Versão</span><strong>v' + escapeHtml(mod.versao) + "</strong></span>" : "") +
            (mod.tamanho ? '<span class="meta-box"><span>Tamanho</span><strong>' + escapeHtml(mod.tamanho) + "</strong></span>" : "") +
            '<span class="meta-box"><span>Compatibilidade</span><strong>' + escapeHtml(mod.compatibilidade) + "</strong></span>" +
          "</div>" +
          '<p class="modal-desc">' + escapeHtml(mod.descricao) + "</p>" +
          credito +
          detalhes +
          '<div class="modal-actions">' +
            (linkDownloadDisponivel
              ? '<button class="btn btn-primary" type="button" data-download>' + iconDownload + " Abrir download</button>"
              : "") +
            '<button class="btn btn-ghost btn-sm" type="button" data-compartilhar>Copiar link</button>' +
            '<p class="modal-note">' + (linkDownloadDisponivel
              ? "O link de download será aberto em outra aba."
              : "Link de download ainda não disponível.") + "</p>" +
          "</div>" +
        "</div>" +
      "</div>";

    if (!modal.open) {
      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
    }

    document.body.classList.add("modal-open");
    var botaoFechar = $("[data-fechar]", modalConteudo);
    if (botaoFechar) botaoFechar.focus();
  }

  function fecharModal() {
    if (!modal) return;
    if (typeof modal.close === "function" && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute("open");
      document.body.classList.remove("modal-open");
    }
  }

  function toast(mensagem, duracao) {
    var elemento = $("#toast");
    if (!elemento) return;
    elemento.textContent = mensagem;
    elemento.classList.add("is-visible");
    clearTimeout(elemento._timer);
    elemento._timer = setTimeout(function () {
      elemento.classList.remove("is-visible");
    }, duracao || 4500);
  }

  function baixarMod(mod) {
    if (!mod) return;
    var nota = $("#modal .modal-note");
    if (mod.download) {
      var link = document.createElement("a");
      link.href = mod.download;
      var externo = /^https?:\/\//i.test(mod.download);
      if (externo) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.download = mod.id + ".zip";
        link.rel = "noopener";
      }
      document.body.appendChild(link);
      link.click();
      link.remove();
      if (nota) nota.textContent = externo
        ? "Link de download aberto em outra aba."
        : "Download iniciado: " + mod.nome;
    } else if (nota) {
      nota.textContent = "Link de download não disponível.";
    }
  }

  function copiarLink(mod) {
    if (!mod) return;
    var url = new URL(urlDoMod(mod), window.location.href).href;
    var botao = modalConteudo ? $("[data-compartilhar]", modalConteudo) : null;
    var nota = $("#modal .modal-note");

    var sucesso = function () {
      if (botao) {
        var original = botao.textContent;
        botao.textContent = "Link copiado!";
        setTimeout(function () {
          botao.textContent = original;
        }, 2200);
      }
      if (nota) nota.textContent = "Link copiado para a área de transferência.";
    };
    var erro = function () {
      if (nota) nota.textContent = "Não foi possível copiar. URL: " + url;
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(sucesso).catch(erro);
      return;
    }

    var campo = document.createElement("textarea");
    campo.value = url;
    campo.setAttribute("readonly", "");
    campo.style.position = "fixed";
    campo.style.opacity = "0";
    document.body.appendChild(campo);
    campo.select();
    try {
      document.execCommand("copy");
      sucesso();
    } catch (e) {
      erro();
    }
    campo.remove();
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        fecharModal();
        return;
      }
      if (e.target.closest("[data-fechar]")) {
        fecharModal();
        return;
      }
      if (e.target.closest("[data-download]")) {
        baixarMod(modAtual);
        return;
      }
      if (e.target.closest("[data-compartilhar]")) {
        copiarLink(modAtual);
      }
    });

    modal.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
      document.title = tituloOriginal;
      if (ignorarRotaAoFechar) {
        ignorarRotaAoFechar = false;
      } else if (rotaCriadaPelaModal) {
        rotaCriadaPelaModal = false;
        window.history.back();
      } else if (modDaRotaAtual()) {
        window.history.replaceState({}, "", baseDoSite());
      }
      if (ultimoFoco && typeof ultimoFoco.focus === "function") {
        ultimoFoco.focus();
      }
    });
  }

  window.addEventListener("popstate", function () {
    normalizarUrlDaPagina();
    var mod = modDaRotaAtual();
    if (mod) {
      rotaCriadaPelaModal = false;
      if (!modal.open || !modAtual || modAtual.id !== mod.id) {
        abrirModal(mod.id, { skipUrl: true });
      }
    } else if (modal && modal.open) {
      rotaCriadaPelaModal = false;
      ignorarRotaAoFechar = true;
      fecharModal();
    }
  });

  /* ---------- FAQ ---------- */
  $$(".faq-q").forEach(function (botao) {
    botao.addEventListener("click", function () {
      var item = botao.closest(".faq-item");
      if (!item) return;
      var aberto = item.classList.toggle("is-open");
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
  });

  /* ---------- Links, números e card de destaque ---------- */
  $$("[data-link]").forEach(function (elemento) {
    var chave = elemento.getAttribute("data-link");
    if (site && site[chave]) elemento.setAttribute("href", site[chave]);
  });

  var statMods = $("#stat-mods");
  if (statMods) statMods.textContent = mods.length;

  var statCategorias = $("#stat-categorias");
  if (statCategorias) statCategorias.textContent = Math.max(0, categorias.length - 1);

  var ano = $("#ano-atual");
  if (ano) ano.textContent = new Date().getFullYear();

  var featured = mods.filter(function (mod) { return mod.destaque; })[0] || mods[0];
  var heroGrid = $(".hero-grid");
  var featureVisual = $(".hero-visual");
  if (heroGrid) heroGrid.classList.toggle("is-empty", !featured);
  if (featureVisual) featureVisual.hidden = !featured;

  if (featured) {
    var featureCat = $("#feature-categoria");
    var featureTitle = $("#feature-titulo");
    var featureResumo = $("#feature-resumo");
    var featureMeta = $("#feature-meta");
    var featureMedia = $("#feature-media");
    var featureImage = site.heroImage || featured.capa;

    if (featureCat) featureCat.textContent = categoriaPorId(featured.categoria).nome;
    if (featureTitle) featureTitle.textContent = featured.nome;
    if (featureResumo) featureResumo.textContent = featured.resumo;
    if (featureMeta) {
      featureMeta.textContent = [
        featured.versao ? "v" + featured.versao : "",
        featured.tamanho || featured.compatibilidade || ""
      ].filter(Boolean).join(" · ");
    }

    if (featureMedia && featureImage) {
      featureMedia.innerHTML = '<img src="' + escapeHtml(featureImage) + '" alt="Imagem em destaque de ' + escapeHtml(featured.nome) + '">';
    }

    var featureButton = $("#feature-botao");
    if (featureButton) {
      featureButton.addEventListener("click", function () {
        abrirModal(featured.id);
      });
    }
  }

  /* ---------- Inicialização ---------- */
  renderFiltros();
  renderCatalogo();

  var parametroMod = null;
  try {
    parametroMod = new URLSearchParams(window.location.search).get("mod");
  } catch (e) {
    parametroMod = null;
  }
  var modDaRota = modDaRotaAtual();
  if (modDaRota) {
    abrirModal(modDaRota.id, { skipUrl: true });
  } else if (parametroMod) {
    abrirModal(parametroMod, { replaceUrl: true });
  }
})();
