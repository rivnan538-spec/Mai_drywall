/* Mai Drywall — lógica. Datos en js/catalogo.js. Solo tablaroca. */
(function () {
  "use strict";
  var estado = { servicio: null, fotoSeleccionada: false, estimado: null };

  function $(id) { return document.getElementById(id); }
  function normalizar(texto) {
    return (texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function enlaceWhatsApp(mensaje) {
    return "https://wa.me/" + WHATSAPP_MAI + "?text=" + encodeURIComponent(mensaje);
  }
  function dinero(n) {
    return "$" + Math.round(n).toLocaleString("es-MX");
  }
  function rango(min, max) {
    return min === max ? dinero(min) : dinero(min) + "–" + dinero(max);
  }
  function mostrarPantalla(nombre) {
    ["inicio", "cotizacion"].forEach(function (p) {
      $("pantalla-" + p).classList.toggle("activa", p === nombre);
    });
    window.scrollTo(0, 0);
  }

  /* ---------- Servicios + buscador ---------- */
  var ORDEN_GRUPOS = ["Muros y divisiones", "Plafones y cajillos",
                      "Nichos, gabinetes y clósets", "Entradas, arcos y reparaciones", "Visita técnica"];
  function pintarServicios(filtro) {
    var contenedor = $("lista-servicios");
    contenedor.innerHTML = "";
    var q = normalizar(filtro).trim();
    var visibles = 0;
    ORDEN_GRUPOS.forEach(function (grupo) {
      var delGrupo = SERVICIOS.filter(function (servicio) {
        if (servicio.grupo !== grupo) return false;
        var texto = normalizar(servicio.nombre + " " + servicio.sinonimos + " " + servicio.nota);
        return !q || q.split(/\s+/).every(function (p) { return texto.indexOf(p) !== -1; });
      });
      if (!delGrupo.length) return;
      var titulo = document.createElement("h3");
      titulo.className = "grupo-titulo";
      titulo.textContent = grupo;
      contenedor.appendChild(titulo);
      var rejilla = document.createElement("div");
      rejilla.className = "rejilla-catalogo";
      delGrupo.forEach(function (servicio) {
        visibles++;
        var tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta-catalogo";
        tarjeta.innerHTML = '<div class="galeria-trabajo"><img class="galeria-principal" alt="" loading="lazy">' +
          '<div class="galeria-miniaturas"></div></div><div class="tarjeta-cuerpo">' +
          '<span class="nombre"></span><span class="precio"></span><span class="nota"></span>' +
          '<button type="button" class="boton boton-cotizar">Cotizar</button></div>';
        var img = tarjeta.querySelector(".galeria-principal");
        var fotos = [servicio.imagen].concat(servicio.galeria || []);
        img.src = fotos[0];
        img.alt = servicio.nombre;
        var miniaturas = tarjeta.querySelector(".galeria-miniaturas");
        fotos.forEach(function (foto, indice) {
          var mini = document.createElement("button");
          mini.type = "button";
          mini.className = "miniatura" + (indice === 0 ? " activa" : "");
          mini.setAttribute("aria-label", "Ver imagen " + (indice + 1) + " de " + servicio.nombre);
          var miniImg = document.createElement("img");
          miniImg.src = foto;
          miniImg.alt = "";
          miniImg.loading = "lazy";
          mini.appendChild(miniImg);
          mini.addEventListener("click", function () {
            img.src = foto;
            miniaturas.querySelectorAll(".miniatura").forEach(function (m) { m.classList.remove("activa"); });
            mini.classList.add("activa");
          });
          miniaturas.appendChild(mini);
        });
        tarjeta.querySelector(".nombre").textContent = servicio.nombre;
        tarjeta.querySelector(".precio").textContent = servicio.precio;
        tarjeta.querySelector(".nota").textContent = servicio.nota;
        tarjeta.querySelector(".boton-cotizar").addEventListener("click", function () {
          abrirCotizacion(servicio);
        });
        rejilla.appendChild(tarjeta);
      });
      contenedor.appendChild(rejilla);
    });
    $("sin-resultados").classList.toggle("oculto", visibles > 0);
  }

  /* ---------- Calculadora ---------- */
  function calcular(tipo, largo, medida2) {
    var t = CALCULADORA[tipo];
    if (!t || !(largo > 0) || !(medida2 > 0)) return null;
    var area = largo * medida2;
    return {
      tipo: tipo, etiqueta: t.etiqueta, largo: largo, medida2: medida2, area: area,
      moMin: area * t.moMin, moMax: area * t.moMax,
      matMin: area * t.matMin, matMax: area * t.matMax
    };
  }
  function textoEstimado(e) {
    return e.etiqueta + ": " + e.largo + " m × " + e.medida2 + " m = " +
      e.area.toFixed(2) + " m². Mano de obra " + rango(e.moMin, e.moMax) +
      "; con material " + rango(e.matMin, e.matMax) + ".";
  }
  function actualizarCalculadora() {
    var tipo = $("calc-tipo").value;
    $("calc-medida2-etiqueta").textContent = CALCULADORA[tipo].medida2;
    var e = calcular(tipo, parseFloat($("calc-largo").value), parseFloat($("calc-medida2").value));
    estado.estimado = e;
    var caja = $("calc-resultado");
    if (!e) { caja.classList.add("oculto"); caja.textContent = ""; return e; }
    caja.classList.remove("oculto");
    caja.innerHTML = "";
    var lineas = [
      "Área: " + e.area.toFixed(2) + " m²",
      "Mano de obra: " + rango(e.moMin, e.moMax),
      "Con material: " + rango(e.matMin, e.matMax)
    ];
    lineas.forEach(function (linea) {
      var p = document.createElement("p");
      p.textContent = linea;
      caja.appendChild(p);
    });
    return e;
  }

  /* ---------- Cotización ---------- */
  function abrirCotizacion(servicio) {
    estado.servicio = servicio;
    var caja = $("servicio-elegido");
    caja.innerHTML = "";
    var linea1 = document.createElement("span");
    linea1.textContent = "Tablaroca — " + servicio.nombre;
    var linea2 = document.createElement("span");
    linea2.className = "precio";
    linea2.textContent = servicio.precio;
    caja.appendChild(linea1);
    caja.appendChild(linea2);
    mostrarPantalla("cotizacion");
  }

  function construirMensaje() {
    var lineas = [
      "Hola Mai, quiero cotizar tablaroca.",
      "",
      "Trabajo: " + estado.servicio.nombre,
      "Precio: " + estado.servicio.precio
    ];
    var campos = [
      ["Nombre", "campo-nombre"], ["Teléfono", "campo-telefono"],
      ["Descripción", "campo-descripcion"], ["Medidas / cantidad", "campo-medidas"],
      ["Dirección completa", "campo-direccion"], ["Código postal", "campo-cp"]
    ];
    campos.forEach(function (c) {
      var valor = $(c[1]).value.trim();
      if (valor) lineas.push(c[0] + ": " + valor);
    });
    if (estado.estimado) lineas.push("Total de la calculadora: " + textoEstimado(estado.estimado));
    if (estado.servicio.id === "visita-tecnica") lineas.push("Quiero agendar la visita técnica de $100 (incluye hoja de materiales y cantidades, cotización de costo y tiempo de entrega).");
    lineas.push("Urgencia: " + $("campo-urgencia").value);
    if ($("campo-fecha").value) lineas.push("Fecha deseada: " + $("campo-fecha").value);
    lineas.push("");
    lineas.push(estado.fotoSeleccionada
      ? "Te adjunto aquí la foto del espacio o del problema."
      : "Si necesitas foto del espacio, te la mando por aquí.");
    return lineas.join("\n");
  }

  function iniciar() {
    var enlaceAsesor = enlaceWhatsApp("Hola Mai, quiero hablar con un asesor sobre tablaroca.");
    $("btn-asesor").href = enlaceAsesor;
    $("btn-asesor-top").href = enlaceAsesor;

    pintarServicios("");
    $("buscador").addEventListener("input", function (e) { pintarServicios(e.target.value); });

    $("btn-no-veo").addEventListener("click", function () {
      abrirCotizacion({ nombre: "Otro trabajo de tablaroca / cotización personalizada",
                        precio: "Cotización personal con visita", nota: "", sinonimos: "" });
    });

    ["calc-tipo", "calc-largo", "calc-medida2"].forEach(function (id) {
      $(id).addEventListener("input", actualizarCalculadora);
      $(id).addEventListener("change", actualizarCalculadora);
    });
    actualizarCalculadora();

    $("form-calculadora").addEventListener("submit", function (e) {
      e.preventDefault();
      var estimado = actualizarCalculadora();
      var mensaje = estimado
        ? "Hola Mai, quiero cotizar tablaroca.\n\n" + textoEstimado(estimado) +
          "\n\nEse es el total según la medida. ¿Agendamos?"
        : "Hola Mai, quiero cotizar tablaroca. ¿Me ayudas con el total según la medida?";
      window.open(enlaceWhatsApp(mensaje), "_blank");
    });

    $("btn-calc-cotizar").addEventListener("click", function () {
      var estimado = actualizarCalculadora();
      var mapa = { "una-cara": "muro-una-cara", "dos-caras": "muro-dos-caras", "plafon": "plafon-liso" };
      var servicio = null;
      SERVICIOS.forEach(function (s) { if (s.id === mapa[$("calc-tipo").value]) servicio = s; });
      if (estimado) {
        $("campo-medidas").value = estimado.largo + " m × " + estimado.medida2 +
          " m = " + estimado.area.toFixed(2) + " m²";
        if (!$("campo-descripcion").value.trim()) {
          $("campo-descripcion").value = textoEstimado(estimado);
        }
      }
      abrirCotizacion(servicio);
    });

    document.querySelectorAll("[data-volver]").forEach(function (boton) {
      boton.addEventListener("click", function () { mostrarPantalla("inicio"); });
    });

    $("campo-foto").addEventListener("change", function (e) {
      var archivo = e.target.files && e.target.files[0];
      estado.fotoSeleccionada = !!archivo;
      var previa = $("foto-previa");
      if (archivo) {
        previa.src = URL.createObjectURL(archivo);
        previa.classList.remove("oculto");
      } else {
        previa.classList.add("oculto");
        previa.removeAttribute("src");
      }
    });

    $("form-cotizacion").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!estado.servicio) return;
      window.open(enlaceWhatsApp(construirMensaje()), "_blank");
    });
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", iniciar);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { enlaceWhatsApp: enlaceWhatsApp, normalizar: normalizar,
                       calcular: calcular, textoEstimado: textoEstimado, rango: rango };
  }
})();
