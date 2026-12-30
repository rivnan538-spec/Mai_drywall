/* Mai — Tablaroca en Puebla. Lógica; datos en js/catalogo.js. */
(function () {
  "use strict";
  var estado = { servicio: null, fotoSeleccionada: false, estimado: null,
                 estimadoServicioId: null, textoAutoDescripcion: "", textoAutoMedidas: "" };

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

  /* ---------- Servicios ---------- */
  function pintarServicios() {
    var contenedor = $("lista-servicios");
    contenedor.innerHTML = "";
    var rejilla = document.createElement("div");
    rejilla.className = "rejilla-catalogo";
    SERVICIOS.forEach(function (servicio) {
      var tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta-catalogo";
      tarjeta.innerHTML = '<div class="galeria-trabajo"><img class="galeria-principal" alt="" loading="lazy">' +
        '<span class="foto-referencia">Foto de referencia</span></div><div class="tarjeta-cuerpo">' +
        '<span class="nombre"></span><span class="nota"></span><span class="precio"></span><span class="visita-servicio"></span>' +
        '<button type="button" class="boton boton-cotizar">Cotizar</button></div>';
      var img = tarjeta.querySelector(".galeria-principal");
      img.src = servicio.imagen;
      img.alt = "Foto de referencia: " + servicio.nombre;
      tarjeta.querySelector(".nombre").textContent = servicio.nombre;
      tarjeta.querySelector(".nota").textContent = servicio.nota;
      tarjeta.querySelector(".precio").textContent = servicio.precio;
      tarjeta.querySelector(".visita-servicio").textContent =
        "Visita técnica: " + dinero(servicio.visitaPrecio) + " · se toma a cuenta si se realiza el trabajo";
      tarjeta.querySelector(".boton-cotizar").addEventListener("click", function () {
        abrirCotizacion(servicio);
      });
      rejilla.appendChild(tarjeta);
    });
    contenedor.appendChild(rejilla);
  }

  /* ---------- Calculadora ---------- */
  function calcular(tipo, largo, medida2) {
    var t = CALCULADORA[tipo];
    if (!t || !(largo > 0) || !(medida2 > 0)) return null;
    var area = largo * medida2;
    return {
      tipo: tipo, etiqueta: t.etiqueta, servicioId: t.servicioId, esRango: !!t.esRango,
      largo: largo, medida2: medida2, area: area, visitaPrecio: t.visitaPrecio,
      moMin: area * t.moMin, moMax: area * t.moMax,
      matMin: area * t.matMin, matMax: area * t.matMax
    };
  }
  function textoEstimado(e) {
    var base = e.etiqueta + ": " + e.largo + " m × " + e.medida2 + " m = " +
      e.area.toFixed(2) + " m². Mano de obra " + rango(e.moMin, e.moMax) +
      "; con material " + rango(e.matMin, e.matMax) + ".";
    return e.esRango
      ? base + " Con material es un rango según perímetro y tipo de plafón; el punto exacto me lo confirmas por escrito en WhatsApp."
      : base + " Total fijo según esa medida.";
  }
  function errorCalculadora(mensaje) {
    var caja = $("calc-error");
    caja.textContent = mensaje || "";
    caja.classList.toggle("oculto", !mensaje);
  }
  function actualizarCalculadora() {
    var tipo = $("calc-tipo").value;
    $("calc-medida2-etiqueta").textContent = CALCULADORA[tipo].medida2;
    var e = calcular(tipo, parseFloat($("calc-largo").value), parseFloat($("calc-medida2").value));
    var caja = $("calc-resultado");
    if (!e) { caja.classList.add("oculto"); caja.textContent = ""; return e; }
    errorCalculadora("");
    caja.classList.remove("oculto");
    caja.innerHTML = "";
    var lineas = [
      "Área: " + e.area.toFixed(2) + " m²",
      "Mano de obra: " + rango(e.moMin, e.moMax),
      "Con material: " + rango(e.matMin, e.matMax)
    ];
    if (e.esRango) {
      lineas.push("Con material: rango según perímetro y tipo. Punto exacto por WhatsApp antes de empezar.");
    } else {
      lineas.push("Total fijo según esa medida.");
    }
    lineas.forEach(function (linea) {
      var p = document.createElement("p");
      p.textContent = linea;
      caja.appendChild(p);
    });
    return e;
  }
  /* Sin medidas válidas no se envía nada: avisa y marca el campo que falta. */
  function estimadoValido() {
    var largo = parseFloat($("calc-largo").value);
    var medida2 = parseFloat($("calc-medida2").value);
    var etiqueta2 = CALCULADORA[$("calc-tipo").value].medida2.replace(" (m)", "").toLowerCase();
    if (!(largo > 0) || !(medida2 > 0)) {
      errorCalculadora("Escribe el largo y el " + etiqueta2 + " en metros, mayores a 0, para calcular tu total. Ej. 3 × 2.5.");
      ($( "calc-largo").value && largo > 0 ? $("calc-medida2") : $("calc-largo")).focus();
      return null;
    }
    if (largo > 100 || medida2 > 100) {
      errorCalculadora("Esa medida se ve muy grande para un muro o plafón de casa. Revisa los metros y vuelve a intentarlo.");
      return null;
    }
    return actualizarCalculadora();
  }

  /* ---------- Cotización ---------- */
  function limpiarEstimadoArrastrado() {
    estado.estimado = null;
    estado.estimadoServicioId = null;
    if (estado.textoAutoDescripcion && $("campo-descripcion").value === estado.textoAutoDescripcion) {
      $("campo-descripcion").value = "";
    }
    if (estado.textoAutoMedidas && $("campo-medidas").value === estado.textoAutoMedidas) {
      $("campo-medidas").value = "";
    }
    estado.textoAutoDescripcion = "";
    estado.textoAutoMedidas = "";
  }
  /* El cálculo de la calculadora solo viaja con su propio servicio:
     abrir otra tarjeta limpia el estimado para no arrastrarlo. */
  function abrirCotizacion(servicio, estimado) {
    if (estimado && estimado.servicioId === servicio.id) {
      estado.estimado = estimado;
      estado.estimadoServicioId = servicio.id;
    } else {
      limpiarEstimadoArrastrado();
    }
    estado.servicio = servicio;
    var caja = $("servicio-elegido");
    caja.innerHTML = "";
    var linea1 = document.createElement("span");
    linea1.textContent = "Tablaroca en Puebla — " + servicio.nombre;
    var linea2 = document.createElement("span");
    linea2.className = "precio";
    linea2.textContent = servicio.precio;
    caja.appendChild(linea1);
    caja.appendChild(linea2);
    mostrarPantalla("cotizacion");
  }

  /* Validación pura (probable en Node): nombre, teléfono a 10 dígitos,
     dirección completa y CP de 5 dígitos obligatorios; fecha no pasada. */
  function validarDatos(datos, hoy) {
    var errores = {};
    if (!datos.nombre || datos.nombre.trim().length < 2) {
      errores.nombre = "Escribe tu nombre.";
    }
    var digitos = (datos.telefono || "").replace(/\D/g, "");
    if (digitos.length === 12 && digitos.indexOf("52") === 0) digitos = digitos.slice(2);
    if (!/^\d{10}$/.test(digitos)) {
      errores.telefono = "Escribe tu teléfono / WhatsApp a 10 dígitos. Ej. 221 000 0000.";
    }
    if (!datos.direccion || datos.direccion.trim().length < 8) {
      errores.direccion = "Escribe tu dirección completa: calle, número y colonia en Puebla.";
    }
    if (!/^\d{5}$/.test((datos.cp || "").trim())) {
      errores.cp = "Escribe tu código postal a 5 dígitos. Ej. 72000.";
    }
    if (datos.fecha && hoy && datos.fecha < hoy) {
      errores.fecha = "La fecha deseada ya pasó. Elige hoy o una fecha próxima.";
    }
    return errores;
  }
  function hoyLocal() {
    var f = new Date();
    var mes = String(f.getMonth() + 1).padStart(2, "0");
    var dia = String(f.getDate()).padStart(2, "0");
    return f.getFullYear() + "-" + mes + "-" + dia;
  }

  function construirMensajeDesde(servicio, datos, estimado, fotoSeleccionada) {
    var lineas = [
      "Hola, bienvenido a Mai. En un momento tengo tu cotización.",
      "",
      "Trabajo: " + servicio.nombre,
      "Precio: " + servicio.precio
    ];
    var campos = [
      ["Nombre", datos.nombre], ["Teléfono", datos.telefono],
      ["Descripción", datos.descripcion], ["Medidas / cantidad", datos.medidas],
      ["Dirección completa", datos.direccion], ["Código postal", datos.cp]
    ];
    campos.forEach(function (c) {
      var valor = (c[1] || "").trim();
      if (valor) lineas.push(c[0] + ": " + valor);
    });
    if (estimado && estimado.servicioId === servicio.id) {
      lineas.push("Cálculo de la calculadora: " + textoEstimado(estimado));
    }
    if (servicio.id === "visita-tecnica") {
      lineas.push("Quiero agendar la visita técnica general de $150 (cotización con material preciso, medidas y volumen total de área a trabajar, vigencia de 15 días; se toma a cuenta de la cotización si se realiza el trabajo).");
    } else if (servicio.visitaPrecio) {
      lineas.push("Visita técnica para este trabajo: " + dinero(servicio.visitaPrecio) +
        " (se toma a cuenta de la cotización si se realiza el trabajo).");
    }
    if (datos.urgencia) lineas.push("¿Qué tan urgente es el trabajo?: " + datos.urgencia);
    if (datos.fecha) lineas.push("Fecha deseada: " + datos.fecha);
    lineas.push("");
    lineas.push(fotoSeleccionada
      ? "Te adjunto aquí la foto del espacio o del problema."
      : "Si necesitas foto del espacio, te la mando por aquí.");
    return lineas.join("\n");
  }
  function leerDatos() {
    return {
      nombre: $("campo-nombre").value,
      telefono: $("campo-telefono").value,
      descripcion: $("campo-descripcion").value,
      medidas: $("campo-medidas").value,
      direccion: $("campo-direccion").value,
      cp: $("campo-cp").value,
      urgencia: $("campo-urgencia").value,
      fecha: $("campo-fecha").value
    };
  }
  var CAMPOS_ERROR = { nombre: "campo-nombre", telefono: "campo-telefono",
                       direccion: "campo-direccion", cp: "campo-cp", fecha: "campo-fecha" };
  function pintarErrores(errores) {
    Object.keys(CAMPOS_ERROR).forEach(function (clave) {
      var campo = $(CAMPOS_ERROR[clave]);
      campo.classList.toggle("campo-error", !!errores[clave]);
      if (errores[clave]) campo.setAttribute("aria-invalid", "true");
      else campo.removeAttribute("aria-invalid");
    });
    var caja = $("errores-formulario");
    var mensajes = Object.keys(errores).map(function (clave) { return errores[clave]; });
    caja.innerHTML = "";
    caja.classList.toggle("oculto", !mensajes.length);
    if (mensajes.length) {
      var titulo = document.createElement("p");
      titulo.textContent = "Antes de enviar, revisa esto:";
      caja.appendChild(titulo);
      var lista = document.createElement("ul");
      mensajes.forEach(function (mensaje) {
        var li = document.createElement("li");
        li.textContent = mensaje;
        lista.appendChild(li);
      });
      caja.appendChild(lista);
    }
    return mensajes.length;
  }

  function iniciar() {
    var enlace = enlaceWhatsApp("Hola, bienvenido a Mai. En un momento tengo tu cotización.");
    ["btn-whatsapp-top", "btn-whatsapp-hero"].forEach(function (id) {
      if ($(id)) $(id).href = enlace;
    });
    $("campo-fecha").min = hoyLocal();

    pintarServicios();
    $("btn-visita").addEventListener("click", function () {
      abrirCotizacion(SERVICIO_VISITA);
    });

    ["calc-tipo", "calc-largo", "calc-medida2"].forEach(function (id) {
      $(id).addEventListener("input", actualizarCalculadora);
      $(id).addEventListener("change", actualizarCalculadora);
    });
    actualizarCalculadora();

    $("form-calculadora").addEventListener("submit", function (e) {
      e.preventDefault();
      var estimado = estimadoValido();
      if (!estimado) return;
      var cierre = estimado.esRango
        ? "¿Me confirmas el punto exacto con material según perímetro y tipo?"
        : "Ese es el total fijo según la medida. ¿Agendamos?";
      var mensaje = "Hola, bienvenido a Mai. En un momento tengo tu cotización.\n\n" +
        textoEstimado(estimado) + "\nVisita técnica para este trabajo: " +
        dinero(estimado.visitaPrecio) +
        " (se toma a cuenta de la cotización si se realiza el trabajo).\n\n" + cierre;
      window.open(enlaceWhatsApp(mensaje), "_blank");
    });

    $("btn-calc-cotizar").addEventListener("click", function () {
      var estimado = estimadoValido();
      if (!estimado) return;
      var servicio = null;
      SERVICIOS.forEach(function (s) { if (s.id === estimado.servicioId) servicio = s; });
      var medidas = estimado.largo + " m × " + estimado.medida2 +
        " m = " + estimado.area.toFixed(2) + " m²";
      $("campo-medidas").value = medidas;
      estado.textoAutoMedidas = medidas;
      if (!$("campo-descripcion").value.trim() ||
          $("campo-descripcion").value === estado.textoAutoDescripcion) {
        var descripcion = textoEstimado(estimado);
        $("campo-descripcion").value = descripcion;
        estado.textoAutoDescripcion = descripcion;
      }
      abrirCotizacion(servicio, estimado);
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

    Object.keys(CAMPOS_ERROR).forEach(function (clave) {
      $(CAMPOS_ERROR[clave]).addEventListener("input", function () {
        this.classList.remove("campo-error");
        this.removeAttribute("aria-invalid");
      });
    });

    $("form-cotizacion").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!estado.servicio) return;
      var datos = leerDatos();
      var errores = validarDatos(datos, hoyLocal());
      if (pintarErrores(errores)) {
        var primera = Object.keys(CAMPOS_ERROR).filter(function (clave) { return errores[clave]; })[0];
        if (primera) $(CAMPOS_ERROR[primera]).focus();
        return;
      }
      window.open(enlaceWhatsApp(
        construirMensajeDesde(estado.servicio, datos, estado.estimado, estado.fotoSeleccionada)
      ), "_blank");
    });
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", iniciar);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { enlaceWhatsApp: enlaceWhatsApp, normalizar: normalizar,
                       calcular: calcular, textoEstimado: textoEstimado, rango: rango,
                       validarDatos: validarDatos, construirMensajeDesde: construirMensajeDesde };
  }
})();
