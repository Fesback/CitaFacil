/* ============================================================
   CitaFácil — reservar.js
   Asistente de reserva en 3 estaciones. Estado en sessionStorage.
   ============================================================ */
window.CitaFacil = window.CitaFacil || {};

(function () {
  "use strict";

  var WKEY = "citafacil.wizard";
  var paso = 1;
  var reserva = { espId: "", fecha: "", hora: "", medico: "" };

  function loadWizard() {
    try {
      var raw = sessionStorage.getItem(WKEY);
      if (raw) {
        var w = JSON.parse(raw);
        paso = w.paso || 1;
        reserva = Object.assign({ espId: "", fecha: "", hora: "", medico: "" }, w.reserva || {});
      }
    } catch (e) {
      /* ignore */
    }
  }

  function saveWizard() {
    sessionStorage.setItem(WKEY, JSON.stringify({ paso: paso, reserva: reserva }));
  }

  function resetWizard() {
    paso = 1;
    reserva = { espId: "", fecha: "", hora: "", medico: "" };
    sessionStorage.removeItem(WKEY);
  }

  function updateJourney() {
    Array.prototype.forEach.call(document.querySelectorAll("#journey .station"), function (st) {
      var n = parseInt(st.dataset.step, 10);
      st.classList.toggle("is-done", n < paso);
      st.classList.toggle("is-active", n === paso);
      if (n === paso) st.setAttribute("aria-current", "step");
      else st.removeAttribute("aria-current");
      var dot = st.querySelector(".station-dot");
      if (dot) {
        if (n < paso) dot.innerHTML = CitaFacil.ui.icons.check;
        else dot.textContent = n;
      }
    });
  }

  function updateButtons() {
    var back = document.getElementById("btn-atras");
    var next = document.getElementById("btn-siguiente");
    if (!back || !next) return;
    back.hidden = paso === 1;
    next.innerHTML =
      paso === 3
        ? CitaFacil.ui.icons.check + " Confirmar cita"
        : "Continuar " + CitaFacil.ui.icons.arrowR;
  }

  function renderSummary() {
    var ui = CitaFacil.ui;
    var box = document.getElementById("resumen-parcial");
    if (!box) return;
    var esp = reserva.espId ? CitaFacil.data.getEspecialidad(reserva.espId) : null;
    var u = CitaFacil.store.getUsuario();
    box.innerHTML =
      '<div class="summary-line"><span class="k">Paciente</span><span class="v">' +
      ui.esc(u ? u.nombre : "—") + "</span></div>" +
      '<div class="summary-line"><span class="k">Línea</span><span class="v">' +
      (esp
        ? '<span style="display:inline-flex;align-items:center;gap:.4rem"><span style="width:10px;height:10px;border-radius:50%;background:' +
          esp.color + '"></span>' + ui.esc(esp.nombre) + "</span>"
        : "—") +
      "</span></div>" +
      '<div class="summary-line"><span class="k">Fecha</span><span class="v">' +
      (reserva.fecha ? ui.fmtFecha(reserva.fecha) : "—") + "</span></div>" +
      '<div class="summary-line"><span class="k">Hora</span><span class="v">' +
      (reserva.hora || "—") + "</span></div>" +
      '<div class="summary-line"><span class="k">Profesional</span><span class="v">' +
      (reserva.medico || "—") + "</span></div>";
  }

  /* ---------- Step 1 ---------- */
  function renderPaso1() {
    var ui = CitaFacil.ui;
    var u = CitaFacil.store.getUsuario();
    var opts = CitaFacil.data.ESPECIALIDADES.map(function (e) {
      var sel = reserva.espId === e.id ? "true" : "false";
      return (
        '<button class="line-option" type="button" data-esp="' + e.id + '" aria-pressed="' + sel +
        '" style="--line-color:' + e.color + '">' +
        '<span class="line-badge">' + ui.esc(e.inicial) + "</span>" +
        '<span><span class="line-name">' + ui.esc(e.nombre) + "</span>" +
        '<span class="line-desc">' + ui.esc(e.desc) + "</span></span></button>"
      );
    }).join("");

    return (
      '<div class="step-panel">' +
      '<div class="plate plate-pad mb-4 ticked" style="--plate-line:var(--l-verde)">' +
      '<span class="line-label" style="--statusline:var(--l-verde)"><span class="tick"></span>Estación 1 · Paciente</span>' +
      '<div class="row row-between row-wrap" style="margin-top:.6rem;align-items:flex-start">' +
      '<div><p class="patient-name">' + ui.esc(u ? u.nombre : "Paciente") + "</p>" +
      '<p class="text-sm muted" style="margin:0">DNI ' + ui.esc(u ? u.dni : "—") + " · " + ui.esc(u ? u.celular : "") + "</p></div>" +
      '<span class="badge badge-ok">' + ui.icons.check + " Verificado</span>" +
      "</div></div>" +
      '<h2 class="step-title">Elige tu línea de atención</h2>' +
      '<p class="text-sm muted mb-4">Cada línea es una especialidad. Selecciona la que necesitas.</p>' +
      '<div class="line-options">' + opts + "</div>" +
      "</div>"
    );
  }

  /* ---------- Step 2 ---------- */
  function renderPaso2() {
    var ui = CitaFacil.ui;
    var esp = CitaFacil.data.getEspecialidad(reserva.espId);
    if (!esp) return renderPaso1();

    var fechas = CitaFacil.data.proximasFechas(14);
    if (!reserva.fecha) reserva.fecha = CitaFacil.data.toISO(fechas[0]);

    var dateBtns = fechas.map(function (d) {
      var iso = CitaFacil.data.toISO(d);
      var sel = reserva.fecha === iso ? "true" : "false";
      return (
        '<button class="date-station" type="button" data-fecha="' + iso + '" aria-pressed="' + sel + '">' +
        '<span class="dow">' + ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"][d.getDay()] + "</span>" +
        '<span class="dnum">' + d.getDate() + "</span>" +
        '<span class="mon">' + ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "set", "oct", "nov", "dic"][d.getMonth()] + "</span>" +
        "</button>"
      );
    }).join("");

    var slots = CitaFacil.data.slots(reserva.fecha, reserva.espId);
    var rows = slots.map(function (s) {
      var disp = CitaFacil.store.cuposDisponibles(reserva.espId, reserva.fecha, s.hora, s.sinteticos);
      var taken = disp <= 0;
      var sel = reserva.hora === s.hora && !taken ? "true" : "false";
      return (
        '<button class="slot-row' + (taken ? " is-taken" : "") + '" type="button" data-hora="' + s.hora +
        '" data-medico="' + ui.esc(s.medico) + '" aria-pressed="' + sel + '"' + (taken ? " disabled" : "") +
        ' style="--slot-color:' + esp.color + '">' +
        '<span class="slot-time">' + s.hora + "</span>" +
        '<span class="slot-info"><span class="slot-medic">' + ui.esc(s.medico) + "</span>" +
        '<span class="slot-sub">' + (taken ? "Sin cupos" : disp + (disp === 1 ? " cupo disponible" : " cupos disponibles")) + "</span></span>" +
        '<span class="slot-state">' + (taken ? "Lleno" : sel === "true" ? "Elegido" : "Elegir") + "</span>" +
        "</button>"
      );
    }).join("");

    return (
      '<div class="step-panel">' +
      '<div class="row row-between row-wrap mb-4" style="align-items:flex-end">' +
      "<div>" +
      '<h2 class="step-title" style="margin:0">' + ui.esc(esp.nombre) + "</h2></div>" +
      '<span class="chip" style="--chip-color:' + esp.color + '"><span class="dot"></span>' + ui.esc(esp.inicial) + "</span>" +
      "</div>" +
      '<p class="text-sm muted mb-4">Elige el día y luego un horario con cupo.</p>' +
      '<div class="date-line" role="group" aria-label="Días disponibles">' + dateBtns + "</div>" +
      '<div class="board mt-4">' +
      '<div class="board-head"><span class="board-title">Salidas · ' + ui.fmtFecha(reserva.fecha) + "</span>" +
      '<span class="board-meta">' + slots.length + " horarios</span></div>" +
      rows +
      "</div></div>"
    );
  }

  /* ---------- Step 3 ---------- */
  function renderPaso3() {
    var ui = CitaFacil.ui;
    var esp = CitaFacil.data.getEspecialidad(reserva.espId);
    var u = CitaFacil.store.getUsuario();
    if (!esp) return renderPaso1();

    var conflict = CitaFacil.store.tieneCitaActiva(u.dni, reserva.espId);
    var warn = conflict
      ? '<div class="plate plate-pad mb-4" style="--plate-line:var(--danger);border-color:var(--danger)">' +
        '<span class="line-label" style="--statusline:var(--danger)"><span class="tick"></span>Atención</span>' +
        '<p class="text-sm" style="margin-top:.5rem">Ya tienes una cita activa en ' + ui.esc(esp.nombre) +
        " (<strong>" + ui.esc(conflict.codigo) + "</strong>). Cancélala en Mis citas antes de reservar otra.</p></div>"
      : "";

    return (
      '<div class="step-panel">' +
      '<h2 class="step-title">Estación 3 · Revisa tu cita</h2>' +
      warn +
      '<div class="ticket" style="--tick-color:' + esp.color + '">' +
      '<div class="ticket-band"></div>' +
      '<div class="ticket-inner">' +
      '<div class="ticket-head"><span class="ticket-line"><span class="dot"></span>' + ui.esc(esp.nombre) + "</span>" +
      '<span class="ticket-code">Por confirmar</span></div>' +
      '<div class="ticket-body">' +
      '<div class="ticket-field"><div class="k">Paciente</div><div class="v">' + ui.esc(u.nombre) + "</div></div>" +
      '<div class="ticket-field"><div class="k">Fecha</div><div class="v">' + ui.fmtFecha(reserva.fecha) + "</div></div>" +
      '<div class="ticket-field"><div class="k">Hora</div><div class="v mono">' + reserva.hora + "</div></div>" +
      '<div class="ticket-field"><div class="k">Profesional</div><div class="v">' + ui.esc(reserva.medico) + "</div></div>" +
      '<div class="ticket-field"><div class="k">DNI</div><div class="v mono">' + ui.esc(u.dni) + "</div></div>" +
      '<div class="ticket-field"><div class="k">Sede</div><div class="v">Centro de Salud · Sede Central</div></div>' +
      "</div>" +
      '<div class="ticket-foot"><span class="ticket-status is-active">Listo para confirmar</span>' +
      '<span class="text-xs muted">Recibirás tu código al confirmar</span></div>' +
      "</div></div>" +
      '<p class="text-sm muted mt-4">' + ui.icons.info +
      " Al confirmar se reserva tu cupo. Si no puedes asistir, cancela desde Mis citas para liberarlo.</p>" +
      "</div>"
    );
  }

  function renderSuccess(cita) {
    var ui = CitaFacil.ui;
    var esp = CitaFacil.data.getEspecialidad(cita.espId);
    var wrap = document.getElementById("reserva-panel");
    var nav = document.getElementById("reserva-nav");
    var journey = document.getElementById("journey");
    if (journey) {
      Array.prototype.forEach.call(journey.querySelectorAll(".station"), function (s) {
        s.classList.add("is-done");
        s.classList.remove("is-active");
        var dot = s.querySelector(".station-dot");
        if (dot) dot.innerHTML = ui.icons.check;
      });
    }
    if (nav) nav.hidden = true;
    wrap.innerHTML =
      '<div class="step-panel success-wrap">' +
      '<div class="success-badge">' + ui.icons.check + "</div>" +
      "<h2>Cita confirmada</h2>" +
      '<p class="muted" style="max-width:44ch;margin:.4rem auto 1.5rem">Guarda tu código. Tu cupo quedó reservado para el ' +
      ui.fmtFecha(cita.fecha) + " a las " + cita.hora + ".</p>" +
      '<div class="ticket" style="--tick-color:' + (esp ? esp.color : "#0c2340") + ';max-width:520px;margin:0 auto;text-align:left">' +
      '<div class="ticket-band"></div><div class="ticket-inner">' +
      '<div class="ticket-head"><span class="ticket-line"><span class="dot"></span>' + ui.esc(cita.especialidad) + "</span>" +
      '<span class="ticket-code">' + ui.esc(cita.codigo) + "</span></div>" +
      '<div class="ticket-body">' +
      '<div class="ticket-field"><div class="k">Paciente</div><div class="v">' + ui.esc(cita.paciente) + "</div></div>" +
      '<div class="ticket-field"><div class="k">Fecha</div><div class="v">' + ui.fmtFecha(cita.fecha) + "</div></div>" +
      '<div class="ticket-field"><div class="k">Hora</div><div class="v mono">' + cita.hora + "</div></div>" +
      '<div class="ticket-field"><div class="k">Profesional</div><div class="v">' + ui.esc(cita.medico) + "</div></div>" +
      "</div>" +
      '<div class="ticket-foot"><span class="ticket-status is-active">Activa</span>' +
      '<span class="ticket-code">' + ui.esc(cita.codigo) + "</span></div>" +
      "</div></div>" +
      '<div class="row" style="justify-content:center;gap:.6rem;margin-top:1.75rem;flex-wrap:wrap">' +
      '<a class="btn btn-primary" href="mis-citas.html">Ver mis citas</a>' +
      '<button class="btn btn-ghost" id="btn-otra">Reservar otra</button>' +
      '<a class="btn btn-ghost" href="index.html">Inicio</a>' +
      "</div></div>";
    var otra = document.getElementById("btn-otra");
    if (otra) {
      otra.onclick = function () {
        resetWizard();
        location.reload();
      };
    }
    if (journey) journey.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function render() {
    updateJourney();
    updateButtons();
    renderSummary();
    var box = document.getElementById("reserva-panel");
    if (!box) return;
    var nav = document.getElementById("reserva-nav");
    if (nav) nav.hidden = false;
    if (paso === 1) box.innerHTML = renderPaso1();
    else if (paso === 2) box.innerHTML = renderPaso2();
    else box.innerHTML = renderPaso3();
    bindPanel();
    saveWizard();
  }

  function bindPanel() {
    // specialties
    Array.prototype.forEach.call(document.querySelectorAll("[data-esp]"), function (b) {
      b.onclick = function () {
        reserva.espId = b.dataset.esp;
        reserva.fecha = "";
        reserva.hora = "";
        reserva.medico = "";
        render();
      };
    });
    // dates
    Array.prototype.forEach.call(document.querySelectorAll("[data-fecha]"), function (b) {
      b.onclick = function () {
        reserva.fecha = b.dataset.fecha;
        reserva.hora = "";
        reserva.medico = "";
        render();
      };
    });
    // slots
    Array.prototype.forEach.call(document.querySelectorAll(".slot-row:not(.is-taken)"), function (b) {
      b.onclick = function () {
        reserva.hora = b.dataset.hora;
        reserva.medico = b.dataset.medico;
        render();
      };
    });
  }

  function validarPaso1() {
    return !!reserva.espId;
  }
  function validarPaso3() {
    if (!reserva.espId || !reserva.fecha || !reserva.hora) return false;
    var u = CitaFacil.store.getUsuario();
    return !CitaFacil.store.tieneCitaActiva(u.dni, reserva.espId);
  }

  function next() {
    if (paso === 1) {
      if (!validarPaso1()) {
        CitaFacil.ui.toast("Elige una línea de atención para continuar.", "error");
        return;
      }
      paso = 2;
      render();
    } else if (paso === 2) {
      if (!reserva.fecha || !reserva.hora) {
        CitaFacil.ui.toast("Elige un día y un horario disponible.", "error");
        return;
      }
      paso = 3;
      render();
    } else {
      confirmarCita();
    }
  }

  function prev() {
    if (paso > 1) {
      paso--;
      render();
    }
  }

  function confirmarCita() {
    var ui = CitaFacil.ui;
    var u = CitaFacil.store.getUsuario();
    if (!reserva.espId || !reserva.fecha || !reserva.hora) {
      ui.toast("Faltan datos de la reserva.", "error");
      return;
    }
    var btn = document.getElementById("btn-siguiente");
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = "Confirmando…";
    }
    var slots = CitaFacil.data.slots(reserva.fecha, reserva.espId);
    var sinteticos = 0;
    slots.forEach(function (s) {
      if (s.hora === reserva.hora) sinteticos = s.sinteticos;
    });
    window.setTimeout(function () {
      var res = CitaFacil.store.crearCita({
        dni: u.dni,
        paciente: u.nombre,
        espId: reserva.espId,
        fecha: reserva.fecha,
        hora: reserva.hora,
        medico: reserva.medico,
        sinteticos: sinteticos
      });
      if (!res.ok) {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = ui.icons.check + " Confirmar cita";
        }
        ui.toast(res.msg, "error");
        return;
      }
      ui.announce("Cita confirmada con código " + res.cita.codigo);
      ui.toast("Tu cita quedó registrada con el código " + res.cita.codigo + ".", "success", "¡Listo!");
      resetWizard();
      renderSuccess(res.cita);
    }, 450);
  }

  function init() {
    loadWizard();
    var back = document.getElementById("btn-atras");
    var nextBtn = document.getElementById("btn-siguiente");
    if (back) back.onclick = prev;
    if (nextBtn) nextBtn.onclick = next;
    render();
  }

  CitaFacil.reservar = {
    init: init,
    render: render,
    get paso() {
      return paso;
    },
    get reserva() {
      return reserva;
    }
  };
})();
