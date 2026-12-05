/* ============================================================
   CitaFácil — ui.js
   Shell compartido: header, drawer, accesibilidad, toasts,
   diálogos y guardas de sesión.
   ============================================================ */
window.CitaFacil = window.CitaFacil || {};

(function () {
  "use strict";

  var DOW = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  var MON = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "set", "oct", "nov", "dic"];

  var I = {
    menu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    access:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.2" r="1.9"/><path d="M12 7v5m0 0-3.2 6.5M12 12l3.2 6.5M5 9.6l7 1.4 7-1.4"/></svg>',
    calendar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/></svg>',
    user:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.8-3.6 3.8-5.6 7.5-5.6S18.7 16.4 19.5 20"/></svg>',
    lock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
    arrowR:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
    arrowL:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H6M11 6l-6 6 6 6"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l4.5 4.5 10.5-11"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
    ticket:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 8.5V7a1.5 1.5 0 0 0-1.5-1.5h-13A1.5 1.5 0 0 0 4 7v1.5a2.5 2.5 0 0 1 0 5V17a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 17v-3.5a2.5 2.5 0 0 1 0-5Z"/><path d="M14 6v12" stroke-dasharray="1.5 3"/></svg>',
    building:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16"/><path d="M15 9h3a2 2 0 0 1 2 2v10M2.5 21h19M8 7h3M8 11h3M8 15h3"/></svg>',
    logout:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2"/><path d="M9 12h11M17 8l4 4-4 4"/></svg>',
    plus:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    alert:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 21.5 20h-19L12 3.5Z"/><path d="M12 10v4.5M12 17.4v.1"/></svg>',
    info:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.7v.1"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c5-2.4 7.5-6 7.5-10.5V5.5L12 3 4.5 5.5v5C4.5 15 7 18.6 12 21Z"/><path d="M9 11.8l2.2 2.2L15.5 9.7"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    users:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17.5 14c2 .6 3.4 2.2 3.9 5"/></svg>',
    chart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v16h16"/><path d="M8 15l3.5-4 3 2.5L20 7"/></svg>'
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseISO(iso) {
    var p = String(iso).split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }

  function fmtFecha(iso) {
    var d = parseISO(iso);
    return DOW[d.getDay()] + " " + d.getDate() + " " + MON[d.getMonth()];
  }

  function fmtFechaLarga(iso) {
    var d = parseISO(iso);
    return DOW[d.getDay()] + " " + d.getDate() + " de " + MON[d.getMonth()] + " " + d.getFullYear();
  }

  function iniciales(nombre) {
    var parts = String(nombre || "?").trim().split(/\s+/);
    var a = (parts[0] || "?")[0] || "?";
    var b = (parts[1] || "")[0] || "";
    return (a + b).toUpperCase();
  }

  var brandMark =
    '<svg viewBox="0 0 40 40" class="brand-mark" aria-hidden="true">' +
    '<circle cx="20" cy="20" r="17" fill="none" stroke="#f2eee3" stroke-width="2.5"/>' +
    '<circle cx="20" cy="20" r="11.5" fill="none" stroke="#d9bd80" stroke-width="3"/>' +
    '<path d="M20 13v14M13 20h14" stroke="#f2eee3" stroke-width="3.2" stroke-linecap="round"/></svg>';

  function navModel(active) {
    var u = CitaFacil.store.getUsuario();
    var links = [{ href: "index.html", label: "Inicio", view: "inicio" }];
    if (u && u.tipo === "paciente") {
      links.push({ href: "reservar.html", label: "Reservar cita", view: "reservar" });
      links.push({ href: "mis-citas.html", label: "Mis citas", view: "mis-citas" });
    } else if (u && u.tipo === "admision") {
      links.push({ href: "dashboard.html", label: "Panel de admisión", view: "dashboard" });
    }
    return links.map(function (l) {
      var cur = l.view === active ? ' aria-current="page"' : "";
      return '<a class="nav-link" href="' + l.href + '"' + cur + ">" + esc(l.label) + "</a>";
    }).join("");
  }

  function drawerModel(active) {
    var links = navModel(active);
    if (!links) return "";
    return links;
  }

  function userArea() {
    var u = CitaFacil.store.getUsuario();
    if (!u) {
      return '<a class="btn btn-brass btn-sm" href="login.html">Ingresar</a>';
    }
    var target = u.tipo === "admision" ? "dashboard.html" : "mis-citas.html";
    var role = u.tipo === "admision" ? (u.cargo || "Admisión") : "Paciente";
    return (
      '<a class="user-chip" href="' + target + '" title="' + esc(u.nombre) + '">' +
      '<span class="user-avatar" aria-hidden="true">' + esc(iniciales(u.nombre)) + "</span>" +
      '<span class="user-meta"><span class="user-name">' + esc(u.nombre) + "</span>" +
      '<span class="user-role">' + esc(role) + "</span></span></a>" +
      '<button class="btn-icon" id="btn-logout" aria-label="Cerrar sesión" title="Cerrar sesión">' + I.logout + "</button>"
    );
  }

  function a11yPanelHTML() {
    return (
      '<aside class="a11y-panel" id="a11y-panel" hidden aria-label="Opciones de accesibilidad">' +
      '<div class="a11y-head"><h3>' + I.access + " Accesibilidad</h3>" +
      '<button class="btn-icon" id="a11y-close" aria-label="Cerrar accesibilidad" style="color:var(--ink)">' + I.close + "</button></div>" +
      '<div class="a11y-option"><div class="a11y-text"><strong>Letra grande</strong><span>Aumenta el tamaño del texto</span></div>' +
      '<button class="switch" id="sw-grande" role="switch" aria-pressed="false" aria-label="Letra grande"></button></div>' +
      '<div class="a11y-option"><div class="a11y-text"><strong>Alto contraste</strong><span>Blanco y negro de máxima legibilidad</span></div>' +
      '<button class="switch" id="sw-contraste" role="switch" aria-pressed="false" aria-label="Alto contraste"></button></div>' +
      '<div class="a11y-option"><div class="a11y-text"><strong>Leer en voz alta</strong><span>Narra el contenido de esta pantalla</span></div>' +
      '<button class="switch" id="sw-voz" role="switch" aria-pressed="false" aria-label="Lectura en voz alta"></button></div>' +
      '<button class="btn btn-ghost btn-block mt-4" id="btn-leer">' + I.info + " Leer esta pantalla</button>" +
      "</aside>"
    );
  }

  function shellHTML(active) {
    return (
      '<a class="skip-link" href="#contenido">Saltar al contenido</a>' +
      '<header class="app-header">' +
      '<div class="container app-bar">' +
      '<button class="btn-icon nav-toggle" id="nav-open" aria-label="Abrir menú de navegación" aria-expanded="false" aria-controls="site-drawer">' + I.menu + "</button>" +
      '<a class="brand" href="index.html" aria-label="CitaFácil, ir al inicio">' + brandMark +
      '<span class="brand-text"><span class="brand-name">CitaFácil</span><span class="brand-tag">Centro de Salud</span></span></a>' +
      '<nav class="main-nav" aria-label="Navegación principal">' + navModel(active) + "</nav>" +
      '<div class="header-spacer"></div>' +
      '<div class="header-actions">' +
      '<button class="btn-icon" id="a11y-open" aria-label="Opciones de accesibilidad" aria-expanded="false" aria-controls="a11y-panel">' + I.access + "</button>" +
      userArea() +
      "</div></div></header>" +
      '<div class="drawer" id="site-drawer" aria-label="Menú" aria-hidden="true">' +
      '<div class="drawer-head"><span class="brand"><span class="brand-name" style="font-size:1.15rem">CitaFácil</span></span>' +
      '<button class="btn-icon" id="drawer-close" aria-label="Cerrar menú">' + I.close + "</button></div>" +
      '<nav class="drawer-body" aria-label="Navegación móvil">' + drawerLinks(active) + "</nav>" +
      '<div class="drawer-foot">' + drawerFoot() + "</div></div>" +
      '<div class="scrim" id="scrim" hidden></div>' +
      a11yPanelHTML() +
      '<div class="toast-region" id="toast-region" aria-live="polite" aria-atomic="false"></div>' +
      '<div id="region-anuncios" class="visually-hidden" aria-live="polite" aria-atomic="true"></div>'
    );
  }

  function drawerLinks(active) {
    var u = CitaFacil.store.getUsuario();
    var items = [{ href: "index.html", label: "Inicio", view: "inicio", icon: "pin" }];
    if (u && u.tipo === "paciente") {
      items.push({ href: "reservar.html", label: "Reservar cita", view: "reservar", icon: "calendar" });
      items.push({ href: "mis-citas.html", label: "Mis citas", view: "mis-citas", icon: "ticket" });
    } else if (u && u.tipo === "admision") {
      items.push({ href: "dashboard.html", label: "Panel de admisión", view: "dashboard", icon: "chart" });
    }
    return items.map(function (it) {
      var cur = it.view === active ? ' aria-current="page"' : "";
      return '<a class="drawer-link" href="' + it.href + '"' + cur + ">" + I[it.icon] + esc(it.label) + "</a>";
    }).join("");
  }

  function drawerFoot() {
    var u = CitaFacil.store.getUsuario();
    if (!u) {
      return '<a class="btn btn-brass btn-block" href="login.html">Ingresar o crear cuenta</a>';
    }
    return '<button class="btn btn-on-riser btn-block" id="drawer-logout">' + I.logout + " Cerrar sesión</button>";
  }

  /* ---------- Accessibility ---------- */
  function applyAccessibility() {
    var acc = CitaFacil.store.getAccesibilidad();
    document.documentElement.classList.toggle("a11y-grande", !!acc.grande);
    document.body.classList.toggle("a11y-contraste", !!acc.contraste);
    setSwitch("sw-grande", acc.grande);
    setSwitch("sw-contraste", acc.contraste);
    setSwitch("sw-voz", acc.voz);
  }

  function setSwitch(id, on) {
    var el = document.getElementById(id);
    if (el) el.setAttribute("aria-pressed", on ? "true" : "false");
  }

  function toggleAcc(key) {
    var acc = CitaFacil.store.getAccesibilidad();
    var patch = {};
    patch[key] = !acc[key];
    CitaFacil.store.setAccesibilidad(patch);
    applyAccessibility();
    var labels = { grande: "Letra grande", contraste: "Alto contraste", voz: "Lectura en voz alta" };
    announce(labels[key] + (CitaFacil.store.getAccesibilidad()[key] ? ": activado" : ": desactivado"));
  }

  function announce(msg) {
    var r = document.getElementById("region-anuncios");
    if (r) {
      r.textContent = "";
      window.setTimeout(function () {
        r.textContent = msg;
      }, 60);
    }
  }

  function readScreen() {
    if (!("speechSynthesis" in window)) {
      toast("Tu navegador no permite la lectura en voz alta.", "error");
      return;
    }
    var main = document.getElementById("contenido") || document.body;
    var text = main.innerText.replace(/\s+/g, " ").trim().slice(0, 700);
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "es-PE";
    u.rate = 0.98;
    window.speechSynthesis.speak(u);
  }

  /* ---------- Toast ---------- */
  function toast(message, type, title) {
    var region = document.getElementById("toast-region");
    if (!region) return;
    type = type || "success";
    var icon = type === "error" ? I.alert : type === "info" ? I.info : I.check;
    var el = document.createElement("div");
    el.className = "toast " + type;
    el.setAttribute("role", "status");
    el.innerHTML =
      '<span class="toast-ico">' + icon + "</span>" +
      '<div class="toast-text">' +
      (title ? "<strong>" + esc(title) + "</strong>" : "") +
      esc(message) +
      "</div>";
    region.appendChild(el);
    window.setTimeout(function () {
      el.classList.add("is-leaving");
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 240);
    }, 4200);
  }

  /* ---------- Dialog ---------- */
  function confirmDialog(opts) {
    return new Promise(function (resolve) {
      var dlg = document.createElement("dialog");
      dlg.className = "dialog";
      dlg.innerHTML =
        '<div class="dialog-body">' +
        "<h3>" + esc(opts.title || "¿Confirmar?") + "</h3>" +
        "<p>" + esc(opts.message || "") + "</p>" +
        '<div class="dialog-actions">' +
        '<button class="btn btn-ghost" data-act="no">' + esc(opts.cancelLabel || "Cancelar") + "</button>" +
        '<button class="btn ' + (opts.danger ? "btn-danger" : "btn-primary") + '" data-act="yes">' +
        esc(opts.confirmLabel || "Confirmar") + "</button>" +
        "</div></div>";
      document.body.appendChild(dlg);
      var done = false;
      function finish(val) {
        if (done) return;
        done = true;
        resolve(val);
        if (dlg.open) dlg.close();
        window.setTimeout(function () {
          if (dlg.parentNode) dlg.parentNode.removeChild(dlg);
        }, 50);
      }
      dlg.addEventListener("close", function () {
        if (!done) finish(false);
      });
      dlg.querySelector('[data-act="yes"]').onclick = function () {
        finish(true);
      };
      dlg.querySelector('[data-act="no"]').onclick = function () {
        finish(false);
      };
      dlg.showModal();
    });
  }

  /* ---------- Guard ---------- */
  function requireAuth(role, next) {
    var u = CitaFacil.store.getUsuario();
    if (u && (!role || u.tipo === role)) return true;
    if (u) {
      location.replace(u.tipo === "admision" ? "dashboard.html" : "mis-citas.html");
      return false;
    }
    var here = location.pathname.split("/").pop() || "index.html";
    var dest = next || here;
    var url = "login.html?next=" + encodeURIComponent(dest);
    if (role === "admision") url += "&rol=admision";
    location.replace(url);
    return false;
  }

  /* ---------- Mount ---------- */
  function mountShell(active) {
    var host = document.getElementById("app-shell");
    if (!host) {
      host = document.createElement("div");
      host.id = "app-shell";
      document.body.insertBefore(host, document.body.firstChild);
    }
    host.innerHTML = shellHTML(active);

    var drawer = document.getElementById("site-drawer");
    var scrim = document.getElementById("scrim");
    var navOpen = document.getElementById("nav-open");
    var a11yPanel = document.getElementById("a11y-panel");
    var a11yOpen = document.getElementById("a11y-open");

    function openDrawer(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      scrim.hidden = !open;
      scrim.classList.toggle("is-open", open);
      if (navOpen) navOpen.setAttribute("aria-expanded", open ? "true" : "false");
    }
    function openA11y(open) {
      a11yPanel.hidden = !open;
      if (a11yOpen) a11yOpen.setAttribute("aria-expanded", open ? "true" : "false");
    }

    if (navOpen) navOpen.onclick = function () { openDrawer(true); };
    var drawerClose = document.getElementById("drawer-close");
    if (drawerClose) drawerClose.onclick = function () { openDrawer(false); };
    if (scrim) scrim.onclick = function () { openDrawer(false); };
    if (a11yOpen) {
      a11yOpen.onclick = function () { openA11y(a11yPanel.hidden); };
    }
    var a11yClose = document.getElementById("a11y-close");
    if (a11yClose) a11yClose.onclick = function () { openA11y(false); };

    // Drawer links + any nav links close the drawer on navigation
    Array.prototype.forEach.call(document.querySelectorAll("#site-drawer a"), function (a) {
      a.addEventListener("click", function () { openDrawer(false); });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!a11yPanel.hidden) openA11y(false);
        if (drawer.classList.contains("is-open")) openDrawer(false);
      }
    });

    // Accessibility switches
    bindSwitch("sw-grande", "grande");
    bindSwitch("sw-contraste", "contraste");
    bindSwitch("sw-voz", "voz");
    var leer = document.getElementById("btn-leer");
    if (leer) leer.onclick = readScreen;

    // Logout
    var logout = document.getElementById("btn-logout");
    if (logout) logout.onclick = doLogout;
    var drawerLogout = document.getElementById("drawer-logout");
    if (drawerLogout) drawerLogout.onclick = doLogout;

    applyAccessibility();
  }

  function bindSwitch(id, key) {
    var el = document.getElementById(id);
    if (el) el.onclick = function () { toggleAcc(key); };
  }

  function doLogout() {
    CitaFacil.store.logout();
    location.href = "index.html";
  }

  CitaFacil.ui = {
    icons: I,
    esc: esc,
    fmtFecha: fmtFecha,
    fmtFechaLarga: fmtFechaLarga,
    iniciales: iniciales,
    mountShell: mountShell,
    toast: toast,
    confirmDialog: confirmDialog,
    announce: announce,
    applyAccessibility: applyAccessibility,
    readScreen: readScreen,
    requireAuth: requireAuth
  };
})();
