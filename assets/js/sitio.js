/* VEBAUTI Consulting — funciones del sitio.
   No necesitas editar este archivo: los textos y datos están en /datos/contenido.js */
(function () {
  "use strict";
  var C = window.CONTENIDO || {};
  var N = C.negocio || {};

  function obtener(ruta) {
    return ruta.split(".").reduce(function (o, k) { return o && o[k] !== undefined ? o[k] : undefined; }, C);
  }
  function soloDigitos(t) { return String(t || "").replace(/\D/g, ""); }
  function enlaceWhatsApp(clave) {
    var msj = (C.whatsapp && (C.whatsapp[clave] || C.whatsapp.general)) || "";
    var num = soloDigitos(N.whatsapp);
    return "https://wa.me/" + num + (msj ? "?text=" + encodeURIComponent(msj) : "");
  }

  // Menú en celular
  var boton = document.querySelector(".boton-menu");
  var menu = document.getElementById("menu");
  if (boton && menu) {
    boton.addEventListener("click", function () {
      var abierto = menu.classList.toggle("abierto");
      boton.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
  }

  // Datos del negocio en todas las páginas
  document.querySelectorAll("[data-dato]").forEach(function (el) {
    var v = obtener(el.getAttribute("data-dato"));
    if (v !== undefined && v !== "") el.textContent = v;
  });
  document.querySelectorAll("[data-tel]").forEach(function (el) { el.href = "tel:+" + soloDigitos(N.whatsapp); });
  document.querySelectorAll("[data-correo]").forEach(function (el) { el.href = "mailto:" + (N.correo || ""); });
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.href = enlaceWhatsApp(el.getAttribute("data-wa"));
    el.target = "_blank"; el.rel = "noopener";
  });
  document.querySelectorAll("[data-anio]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Fotos de personas (si se configuraron)
  document.querySelectorAll("[data-foto]").forEach(function (el) {
    var src = obtener(el.getAttribute("data-foto"));
    if (src) {
      var img = new Image();
      img.alt = el.getAttribute("aria-label") || "";
      img.onload = function () { el.textContent = ""; el.appendChild(img); };
      img.src = src;
    }
  });

  // Datos estructurados para Google (negocio local)
  if (N.nombreComercial) {
    var ld = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": N.nombreComercial,
      "legalName": N.nombreFiscal,
      "url": N.dominio ? "https://" + N.dominio + "/" : undefined,
      "telephone": N.whatsapp ? "+" + soloDigitos(N.whatsapp) : undefined,
      "email": N.correo,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": N.calleYNumero,
        "addressLocality": "Morelia",
        "addressRegion": "Michoacán",
        "postalCode": N.codigoPostal,
        "addressCountry": "MX"
      },
      "areaServed": ["Morelia", "Michoacán", "México"],
      "slogan": N.lema
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  // Formularios de cotización
  document.querySelectorAll("form[data-formulario]").forEach(function (form) {
    var clave = form.getAttribute("data-formulario");
    var def = C.formularios && C.formularios[clave];
    var cont = form.querySelector(".campos");
    if (!def || !cont) return;

    def.campos.forEach(function (c) {
      var div = document.createElement("div");
      div.className = "campo";
      div.dataset.campo = c.id;
      var req = c.requerido ? ' <span class="requerido" aria-hidden="true">*</span>' : "";
      var html = "";
      if (c.tipo === "opciones") {
        html += '<span class="rotulo" id="r-' + c.id + '">' + c.etiqueta + req + "</span>";
        html += '<div class="opciones" role="radiogroup" aria-labelledby="r-' + c.id + '">';
        c.opciones.forEach(function (op, i) {
          html += '<label class="opcion"><input type="radio" name="' + c.id + '" value="' + op.replace(/"/g, "&quot;") + '"' + (c.requerido && i === 0 ? " required" : "") + "> <span>" + op + "</span></label>";
        });
        html += "</div>";
      } else if (c.tipo === "lista") {
        html += '<label for="f-' + c.id + '">' + c.etiqueta + req + "</label>";
        html += '<select id="f-' + c.id + '" name="' + c.id + '"' + (c.requerido ? " required" : "") + '><option value="">Elige una opción</option>';
        c.opciones.forEach(function (op) { html += "<option>" + op + "</option>"; });
        html += "</select>";
      } else if (c.tipo === "parrafo") {
        html += '<label for="f-' + c.id + '">' + c.etiqueta + req + "</label>";
        html += '<textarea id="f-' + c.id + '" name="' + c.id + '"' + (c.requerido ? " required" : "") + ' placeholder="' + (c.ejemplo || "") + '"></textarea>';
      } else {
        var tipo = c.tipo === "correo" ? "email" : c.tipo === "telefono" ? "tel" : "text";
        var auto = c.tipo === "correo" ? "email" : c.tipo === "telefono" ? "tel" : (c.id === "nombre" ? "name" : "off");
        html += '<label for="f-' + c.id + '">' + c.etiqueta + req + "</label>";
        html += '<input type="' + tipo + '" id="f-' + c.id + '" name="' + c.id + '" autocomplete="' + auto + '"' + (c.requerido ? " required" : "") + ' placeholder="' + (c.ejemplo || "") + '">';
      }
      if (c.nota) html += '<div class="nota-campo oculto" role="status">' + c.nota.texto + "</div>";
      html += '<div class="error-campo oculto"></div>';
      div.innerHTML = html;
      cont.appendChild(div);

      if (c.nota) {
        div.addEventListener("change", function () {
          var marcado = div.querySelector("input:checked, select");
          var val = marcado ? marcado.value : "";
          div.querySelector(".nota-campo").classList.toggle("oculto", val !== c.nota.cuando);
        });
      }
      div.addEventListener("input", function () { div.querySelector(".error-campo").classList.add("oculto"); });
      div.addEventListener("change", function () { div.querySelector(".error-campo").classList.add("oculto"); });
    });

    var estado = form.querySelector(".estado-envio");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valido = true, primero = null;
      def.campos.forEach(function (c) {
        var div = cont.querySelector('[data-campo="' + c.id + '"]');
        var err = div.querySelector(".error-campo");
        var val = valor(form, c);
        var msj = "";
        if (c.requerido && !val) msj = "Este dato es necesario para preparar tu cotización.";
        else if (val && c.tipo === "correo" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) msj = "Revisa el correo; parece incompleto.";
        else if (val && c.tipo === "telefono" && soloDigitos(val).length < 10) msj = "Escribe el número a 10 dígitos.";
        if (msj) { err.textContent = msj; err.classList.remove("oculto"); valido = false; primero = primero || div; }
      });
      var acepta = form.querySelector("[name=acepto]");
      var errAcepta = form.querySelector(".error-acepto");
      if (acepta && !acepta.checked) { errAcepta.classList.remove("oculto"); valido = false; primero = primero || acepta; }
      else if (errAcepta) errAcepta.classList.add("oculto");
      if (!valido) { primero.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      if (form.querySelector("[name=botcheck]").checked) return;

      var datos = { access_key: N.web3formsKey, subject: "Solicitud de cotización: " + def.titulo, from_name: N.nombreComercial || "Sitio web", servicio: def.titulo };
      def.campos.forEach(function (c) { datos[c.etiqueta] = valor(form, c) || "—"; });
      var correo = def.campos.filter(function (c) { return c.tipo === "correo"; })[0];
      if (correo) datos.replyto = valor(form, correo);

      if (!N.web3formsKey || N.web3formsKey.indexOf("[") === 0) {
        mostrar(estado, "mal", "El formulario aún no está conectado. Mientras tanto, escríbenos por WhatsApp y con gusto te atendemos.");
        return;
      }
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true; btn.textContent = "Enviando…";
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(datos)
      }).then(function (r) { return r.json(); }).then(function (r) {
        if (r.success) {
          form.querySelector(".campos").classList.add("oculto");
          form.querySelector(".pie-formulario").classList.add("oculto");
          mostrar(estado, "ok", "<strong>¡Gracias! Recibimos tu solicitud.</strong> Te contactaremos por WhatsApp o correo con tu cotización. Si prefieres, también puedes <a data-wa-dinamico href='" + enlaceWhatsApp(clave) + "' target='_blank' rel='noopener'>escribirnos por WhatsApp</a>.");
        } else { throw new Error(r.message); }
      }).catch(function () {
        btn.disabled = false; btn.textContent = "Enviar solicitud";
        mostrar(estado, "mal", "No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo, o escríbenos por WhatsApp.");
      });
    });
  });

  function valor(form, c) {
    if (c.tipo === "opciones") { var m = form.querySelector('[name="' + c.id + '"]:checked'); return m ? m.value : ""; }
    var el = form.querySelector('[name="' + c.id + '"]');
    return el ? el.value.trim() : "";
  }
  function mostrar(el, tipo, html) { el.className = "estado-envio " + tipo; el.innerHTML = html; el.scrollIntoView({ behavior: "smooth", block: "center" }); }
})();
