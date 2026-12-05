/* ============================================================
   CitaFácil — login.js (ingreso, registro, admisión)
   ============================================================ */
window.CitaFacil = window.CitaFacil || {};

(function () {
  "use strict";

  var ALLOWED = ["index.html", "reservar.html", "mis-citas.html", "dashboard.html"];

  function getParam(name) {
    return new URLSearchParams(location.search).get(name);
  }

  function safeNext() {
    var n = getParam("next");
    if (n && ALLOWED.indexOf(n) !== -1) return n;
    return null;
  }

  function go(next) {
    location.href = next || "mis-citas.html";
  }

  function showTab(tab) {
    Array.prototype.forEach.call(document.querySelectorAll(".segmented button"), function (b) {
      b.setAttribute("aria-selected", b.dataset.tab === tab ? "true" : "false");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".auth-form"), function (f) {
      f.classList.toggle("is-active", f.dataset.form === tab);
    });
    var first = document.querySelector('.auth-form[data-form="' + tab + '"] input');
    if (first) first.focus();
  }

  function errorFor(input, message) {
    var field = input.closest(".field");
    var err = field && field.querySelector(".field-error");
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (err) {
        err.textContent = message;
        err.classList.add("is-visible");
      }
    } else {
      input.removeAttribute("aria-invalid");
      if (err) err.classList.remove("is-visible");
    }
  }

  function init() {
    var store = CitaFacil.store;
    var ui = CitaFacil.ui;
    var next = safeNext();

    // A logged-in visitor going straight to a task is not asked to log in again.
    var existing = store.getUsuario();
    if (existing && next) {
      location.replace(existing.tipo === "admision" ? "dashboard.html" : next);
      return;
    }

    // Tab wiring
    Array.prototype.forEach.call(document.querySelectorAll(".segmented button"), function (b) {
      b.onclick = function () {
        showTab(b.dataset.tab);
      };
    });

    // Determine initial tab
    if (getParam("rol") === "admision") showTab("admision");
    else if (location.hash === "#registro") showTab("registro");
    else showTab("ingresar");

    // ---- Ingreso paciente ----
    var formIng = document.getElementById("form-ingresar");
    if (formIng) {
      formIng.onsubmit = function (e) {
        e.preventDefault();
        var dni = document.getElementById("dni-ingreso");
        var val = dni.value.trim();
        if (!/^\d{8}$/.test(val)) {
          errorFor(dni, "Ingresa tu DNI de 8 dígitos.");
          ui.toast("El DNI debe tener 8 dígitos.", "error");
          return;
        }
        errorFor(dni, null);
        var res = store.loginPaciente(val);
        if (!res.ok) {
          errorFor(dni, res.msg);
          ui.toast(res.msg, "error");
          return;
        }
        ui.toast("Bienvenido, " + res.usuario.nombre + ".", "success", "Sesión iniciada");
        location.href = next || "mis-citas.html";
      };
    }

    // Demo chips
    Array.prototype.forEach.call(document.querySelectorAll("[data-dni]"), function (chip) {
      chip.onclick = function () {
        var dni = document.getElementById("dni-ingreso");
        dni.value = chip.dataset.dni;
        if (formIng) formIng.requestSubmit();
      };
    });

    // ---- Registro ----
    var formReg = document.getElementById("form-registro");
    if (formReg) {
      formReg.onsubmit = function (e) {
        e.preventDefault();
        var f = {
          dni: document.getElementById("reg-dni"),
          nombres: document.getElementById("reg-nombres"),
          apellidos: document.getElementById("reg-apellidos"),
          celular: document.getElementById("reg-celular"),
          correo: document.getElementById("reg-correo")
        };
        var ok = true;
        if (!/^\d{8}$/.test(f.dni.value.trim())) { errorFor(f.dni, "8 dígitos."); ok = false; } else errorFor(f.dni, null);
        if (!f.nombres.value.trim()) { errorFor(f.nombres, "Requerido."); ok = false; } else errorFor(f.nombres, null);
        if (!f.apellidos.value.trim()) { errorFor(f.apellidos, "Requerido."); ok = false; } else errorFor(f.apellidos, null);
        if (!/^9\d{8}$/.test(f.celular.value.trim())) { errorFor(f.celular, "9 dígitos, empieza con 9."); ok = false; } else errorFor(f.celular, null);
        if (!ok) {
          ui.toast("Revisa los campos marcados.", "error");
          return;
        }
        var res = store.registrar({
          dni: f.dni.value.trim(),
          nombres: f.nombres.value.trim(),
          apellidos: f.apellidos.value.trim(),
          celular: f.celular.value.trim(),
          correo: f.correo.value.trim()
        });
        if (!res.ok) {
          errorFor(f.dni, res.msg);
          ui.toast(res.msg, "error");
          return;
        }
        store.loginPaciente(res.cuenta.dni);
        ui.toast("Cuenta creada. Ya puedes reservar tu cita.", "success", "Registro completo");
        location.href = next || "reservar.html";
      };
    }

    // ---- Admisión ----
    var formAdm = document.getElementById("form-admision");
    if (formAdm) {
      formAdm.onsubmit = function (e) {
        e.preventDefault();
        var cod = document.getElementById("cod-admision");
        var res = store.loginAdmision(cod.value.trim().toUpperCase());
        if (!res.ok) {
          errorFor(cod, res.msg);
          ui.toast(res.msg, "error");
          return;
        }
        errorFor(cod, null);
        ui.toast("Acceso de admisión concedido.", "success", "Panel de admisión");
        location.href = "dashboard.html";
      };
    }
  }

  CitaFacil.auth = { init: init };
})();
