(function () {
  "use strict";

  var status = document.querySelector(".route-loading");
  var baseUrl = new URL("../", window.location.href);
  var basePath = baseUrl.pathname;

  fetch(new URL("index.html", baseUrl).href)
    .then(function (response) {
      if (!response.ok) throw new Error("Não foi possível carregar o catálogo.");
      return response.text();
    })
    .then(function (html) {
      if (!/<html[\s>]/i.test(html)) throw new Error("A página inicial retornou conteúdo inválido.");

      html = html.replace(/<head([^>]*)>/i, function (head) {
        return head + '<base href="' + basePath + '">';
      });

      document.open();
      document.write(html);
      document.close();
    })
    .catch(function (error) {
      document.title = "Mod indisponível — ModZone SAn";
      if (status) {
        var indicator = status.querySelector(".route-loading__indicator");
        if (indicator) indicator.remove();
        status.textContent = "Não foi possível abrir este mod. Tente novamente.";
      }
      console.error("ModZone: não foi possível abrir a rota do mod.", error);
    });
})();
