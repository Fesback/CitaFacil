/* ============================================================
   CitaFácil — miscitas.js
   Buscar, ver y cancelar citas (con confirmación).
   ============================================================ */
window.CitaFacil = window.CitaFacil || {};

(function () {
  "use strict";

  var justCancelled = null;

  function ticketHTML(cita) {
    var ui = CitaFacil.ui;
    var esp = CitaFacil.data.getEspecialidad(cita.espId);
    var color = esp ? esp.color : "#0c2340";
    var cancelada = cita.estado === "cancelada";
    var actions = cancelada
      ? '<span class="text-xs muted">Cancelada el ' + ui.fmtFecha((cita.canceladoEn || "").slice(0, 10)) + "</span>"
      : '<button class="btn btn-ghost btn-sm" data-cancel="' + ui.esc(cita.codigo) + '">' + ui.icons.close + " Cancelar cita</button>";

    return (
      '<article class="ticket' + (cancelada ? " is-cancelled" : "") + '" data-code="' + ui.esc(cita.codigo) +
      '" style="--tick-color:' + color + '">' +
      '<div class="ticket-band"></div>' +
      '<div class="ticket-inner">' +
      '<div class="ticket-head">' +
      '<span class="ticket-line"><span class="dot"></span>' + ui.esc(cita.especialidad) + "</span>" +
      '<span class="ticket-code">' + ui.esc(cita.codigo) + "</span></div>" +
      '<div class="ticket-body">' +
      '<div class="ticket-field"><div class="k">Paciente</div><div class="v">' + ui.esc(cita.paciente) + "</div></div>" +
      '<div class="ticket-field"><div class="k">Fecha</div><div class="v">' + ui.fmtFecha(cita.fecha) + "</div></div>" +
      '<div class="ticket-field"><div class="k">Hora</div><div class="v mono">' + ui.esc(cita.hora) + "</div></div>" +
      '<div class="ticket-field"><div class="k">Profesional</div><div class="v">' + ui.esc(cita.medico) + "</div></div>" +
      '<div class="ticket-field"><div class="k">DNI</div><div class="v mono">' + ui.esc(cita.dni) + "</div></div>" +
      '<div class="ticket-field"><div class="k">Sede</div><div class="v">Sede Central</div></div>' +
      "</div>" +
      '<div class="ticket-foot">' +
      '<span class="ticket-status ' + (cancelada ? "is-cancelled" : "is-active") + '">' +
      (cancelada ? "Anulada" : "Activa") + "</span>" +
      actions +
      "</div></div>" +
      (cancelada ? '<span class="stamp' + (justCancelled === cita.codigo ? " just-stamped" : "") + '">ANULADA</span>' : "") +
      "</article>"
    );
  }

  function render() {
    var ui = CitaFacil.ui;
    var u = CitaFacil.store.getUsuario();
    var input = document.getElementById("busca-citas");
    var list = document.getElementById("lista-citas");
    var countEl = document.getElementById("conteo-citas");
    if (!list) return;

    var query = input ? input.value.trim() : "";
    var citas = CitaFacil.store.buscarCitas(query || (u && u.tipo === "paciente" ? u.dni : ""));

    // When searching by DNI/código, show any matches; else current user's.
    if (!query && u && u.tipo === "paciente") {
      citas = CitaFacil.store.getCitasDe(u.dni);
    }

    if (countEl) {
      countEl.textContent = citas.length + (citas.length === 1 ? " cita" : " citas");
    }

    if (citas.length === 0) {
      list.innerHTML =
        '<div class="empty">' + ui.icons.ticket +
        "<h3>" + (query ? "Sin resultados" : "Aún no tienes citas") + "</h3>" +
        "<p>" + (query
          ? "No encontramos citas para “" + ui.esc(query) + "”. Revisa el DNI o el código."
          : "Cuando reserves una cita aparecerá aquí con su código y podrás gestionarla.") + "</p>" +
        '<a class="btn btn-primary btn-sm" href="reservar.html">' + ui.icons.plus + " Reservar una cita</a>" +
        "</div>";
      return;
    }

    list.innerHTML =
      '<div class="stack stack-4">' + citas.map(ticketHTML).join("") + "</div>";

    Array.prototype.forEach.call(list.querySelectorAll("[data-cancel]"), function (b) {
      b.onclick = function () {
        var code = b.dataset.cancel;
        ui.confirmDialog({
          title: "¿Cancelar esta cita?",
          message:
            "Se anulará la cita " + code + " y el cupo volverá a estar disponible para otro paciente.",
          confirmLabel: "Sí, cancelar",
          cancelLabel: "No, mantener",
          danger: true
        }).then(function (yes) {
          if (!yes) return;
          var res = CitaFacil.store.cancelarCita(code);
          if (!res.ok) {
            ui.toast(res.msg, "error");
            return;
          }
          justCancelled = code;
          ui.toast("Cita " + code + " anulada. El cupo quedó liberado.", "success", "Cita cancelada");
          render();
          justCancelled = null;
        });
      };
    });
  }

  function init() {
    var ui = CitaFacil.ui;
    var input = document.getElementById("busca-citas");
    var u = CitaFacil.store.getUsuario();

    if (input && u && u.tipo === "paciente") {
      input.placeholder = "Buscar por DNI o código (ej. " + u.dni + ")";
    }
    if (input) {
      input.oninput = function () {
        render();
      };
    }
    render();
  }

  CitaFacil.misCitas = { init: init, render: render };
})();
