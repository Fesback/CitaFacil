/* ============================================================
   CitaFácil — dashboard.js
   Panel de admisión: lee datos sintéticos + citas reales de
   localStorage. KPIs, gráficos y tablas.
   ============================================================ */
window.CitaFacil = window.CitaFacil || {};

(function () {
  "use strict";

  var barChart = null;
  var lineChart = null;
  var filtro = { mes: "todos", esp: "todas" };

  function mean(arr) {
    if (!arr.length) return 0;
    return arr.reduce(function (a, b) { return a + b; }, 0) / arr.length;
  }

  function filtered() {
    return CitaFacil.data.REGISTROS.filter(function (r) {
      return (filtro.mes === "todos" || r.mes === filtro.mes) &&
        (filtro.esp === "todas" || r.especialidad === filtro.esp);
    });
  }

  function renderLive() {
    var store = CitaFacil.store;
    var activas = store.contarActivas();
    var total = store.getCitas().length;
    var cuentas = Object.keys(store.cuentas()).length;
    setText("ls-activas", activas);
    setText("ls-canceladas", total - activas);
    setText("ls-cuentas", cuentas);
  }

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function flag(pct, kind) {
    // kind: min (must be >= target) or max (must be <= target)
    if (kind === "min") {
      if (pct >= 85) return { cls: "ok", label: "Cumple" };
      if (pct >= 70) return { cls: "warn", label: "En riesgo" };
      return { cls: "bad", label: "Bajo" };
    }
    if (pct <= 10) return { cls: "ok", label: "Cumple" };
    if (pct <= 15) return { cls: "warn", label: "En riesgo" };
    return { cls: "bad", label: "Alto" };
  }

  function renderKPIs() {
    var regs = filtered();
    var ocup = regs.length ? mean(regs.map(function (r) { return r.ocupacion; })) : 0;
    var inas = regs.length ? mean(regs.map(function (r) { return r.inasistencia; })) : 0;
    var dig = regs.reduce(function (a, r) { return a + r.digital; }, 0);
    var pres = regs.reduce(function (a, r) { return a + r.presencial; }, 0);
    var presPct = dig + pres > 0 ? (pres / (dig + pres)) * 100 : 0;
    var localActivas = CitaFacil.store.contarActivas();

    fillKPI("kpi-ocupacion", ocup, "kpi-ocupacion-flag", flag(ocup, "min"));
    fillKPI("kpi-inasistencia", inas, "kpi-inasistencia-flag", flag(inas, "max"));
    var pf = { cls: presPct >= 30 ? "ok" : "warn", label: presPct >= 30 ? "Cumple" : "Bajo" };
    fillKPI("kpi-presencial", presPct, "kpi-presencial-flag", pf);
    fillKPI("kpi-local", localActivas, "kpi-local-flag", { cls: "ok", label: "Local" }, true);
  }

  function fillKPI(valueId, value, flagId, f, integer) {
    var v = document.getElementById(valueId);
    if (v) {
      v.innerHTML = (integer ? Math.round(value) : value.toFixed(1)) +
        '<span class="unit">' + (integer ? "" : "%") + "</span>";
    }
    var fl = document.getElementById(flagId);
    if (fl) {
      fl.className = "kpi-flag " + f.cls;
      fl.textContent = f.label;
    }
  }

  function renderBarChart() {
    var canvas = document.getElementById("chart-especialidades");
    if (!canvas || typeof Chart === "undefined") return;
    var regs = filtered();
    var espIds = filtro.esp === "todas"
      ? CitaFacil.data.ESPECIALIDADES.map(function (e) { return e.id; })
      : [filtro.esp];

    var labels = espIds.map(function (id) {
      var e = CitaFacil.data.getEspecialidad(id);
      return e ? e.nombre.replace(" y Obstetricia", "") : id;
    });
    var digital = espIds.map(function (id) {
      return regs.filter(function (r) { return r.especialidad === id; })
        .reduce(function (a, r) { return a + r.digital; }, 0);
    });
    var presencial = espIds.map(function (id) {
      return regs.filter(function (r) { return r.especialidad === id; })
        .reduce(function (a, r) { return a + r.presencial; }, 0);
    });

    if (barChart) barChart.destroy();
    barChart = new Chart(canvas, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Digital",
            data: digital,
            backgroundColor: "#2b56d6",
            borderRadius: 3,
            maxBarThickness: 26
          },
          {
            label: "Presencial",
            data: presencial,
            backgroundColor: "#b57800",
            borderRadius: 3,
            maxBarThickness: 26
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: { boxWidth: 12, boxHeight: 12, font: { family: "Barlow", size: 12 }, color: "#3a4d63", usePointStyle: true }
          },
          tooltip: { backgroundColor: "#0a1d33", titleFont: { family: "Barlow Condensed" }, bodyFont: { family: "Barlow" } }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { family: "Barlow", size: 11 }, color: "#3a4d63" } },
          y: {
            beginAtZero: true,
            grid: { color: "rgba(12,35,64,.08)" },
            ticks: { font: { family: "Roboto Mono", size: 11 }, color: "#58687a" }
          }
        }
      }
    });
  }

  function renderLineChart() {
    var canvas = document.getElementById("chart-evolucion");
    if (!canvas || typeof Chart === "undefined") return;
    var regs = filtered();

    var weeks = [];
    regs.forEach(function (r) {
      if (weeks.indexOf(r.semana) === -1) weeks.push(r.semana);
    });
    weeks.sort(function (a, b) { return a - b; });

    var ocup = weeks.map(function (w) {
      var rows = regs.filter(function (r) { return r.semana === w; });
      return +mean(rows.map(function (r) { return r.ocupacion; })).toFixed(1);
    });
    var inas = weeks.map(function (w) {
      var rows = regs.filter(function (r) { return r.semana === w; });
      return +mean(rows.map(function (r) { return r.inasistencia; })).toFixed(1);
    });

    if (lineChart) lineChart.destroy();
    lineChart = new Chart(canvas, {
      type: "line",
      data: {
        labels: weeks.map(function (w) { return "S" + w; }),
        datasets: [
          {
            label: "Ocupación %",
            data: ocup,
            borderColor: "#1e8567",
            backgroundColor: "rgba(30,133,103,.12)",
            fill: true,
            tension: 0.35,
            pointRadius: 3,
            pointBackgroundColor: "#1e8567",
            borderWidth: 2.4
          },
          {
            label: "Inasistencia %",
            data: inas,
            borderColor: "#cf2736",
            backgroundColor: "transparent",
            tension: 0.35,
            pointRadius: 3,
            pointBackgroundColor: "#cf2736",
            borderWidth: 2.4,
            borderDash: [5, 4]
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: { boxWidth: 12, boxHeight: 12, font: { family: "Barlow", size: 12 }, color: "#3a4d63", usePointStyle: true }
          },
          tooltip: { backgroundColor: "#0a1d33", titleFont: { family: "Barlow Condensed" }, bodyFont: { family: "Barlow" } }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { family: "Roboto Mono", size: 11 }, color: "#58687a" } },
          y: {
            beginAtZero: true,
            max: 100,
            grid: { color: "rgba(12,35,64,.08)" },
            ticks: {
              font: { family: "Roboto Mono", size: 11 },
              color: "#58687a",
              callback: function (v) { return v + "%"; }
            }
          }
        }
      }
    });
  }

  function renderTable() {
    var tbody = document.getElementById("tbody-analitica");
    if (!tbody) return;
    var regs = filtered().slice().sort(function (a, b) {
      return a.semana - b.semana || a.especialidad.localeCompare(b.especialidad);
    });
    tbody.innerHTML = regs.map(function (r) {
      var esp = CitaFacil.data.getEspecialidad(r.especialidad);
      return (
        "<tr><td class='mono'>S" + r.semana + "</td><td>" + CitaFacil.ui.esc(r.mes) + "</td>" +
        "<td>" + CitaFacil.ui.esc(esp ? esp.nombre : r.especialidad) + "</td>" +
        "<td class='num'>" + r.digital + "</td><td class='num'>" + r.presencial + "</td>" +
        "<td class='num'>" + r.ocupacion + "%</td>" +
        "<td class='num " + (r.inasistencia > 10 ? "status-bad" : "status-ok") + "'>" + r.inasistencia + "%</td></tr>"
      );
    }).join("");
  }

  function renderCitasLocales() {
    var tbody = document.getElementById("tbody-citas");
    var count = document.getElementById("conteo-citas-dash");
    if (!tbody) return;
    var citas = CitaFacil.store.getCitas().slice().sort(function (a, b) {
      return (a.fecha + a.hora).localeCompare(b.fecha + b.hora);
    });
    if (count) count.textContent = citas.length + (citas.length === 1 ? " registro" : " registros");
    if (!citas.length) {
      tbody.innerHTML =
        "<tr><td colspan='6' style='text-align:center;padding:1.4rem;color:var(--ink-3)'>" +
        "Aún no hay citas registradas en este dispositivo. Reserva una para verla aquí.</td></tr>";
      return;
    }
    tbody.innerHTML = citas.map(function (c) {
      var activa = c.estado === "activa";
      return (
        "<tr><td class='mono'>" + CitaFacil.ui.esc(c.codigo) + "</td>" +
        "<td>" + CitaFacil.ui.esc(c.paciente) + "</td>" +
        "<td>" + CitaFacil.ui.esc(c.especialidad) + "</td>" +
        "<td>" + CitaFacil.ui.fmtFecha(c.fecha) + "</td>" +
        "<td class='mono'>" + CitaFacil.ui.esc(c.hora) + "</td>" +
        "<td class='" + (activa ? "status-ok" : "status-bad") + "'>" + (activa ? "Activa" : "Anulada") + "</td></tr>"
      );
    }).join("");
  }

  function populateFilters() {
    var mesSel = document.getElementById("filtro-mes");
    var espSel = document.getElementById("filtro-esp");
    if (mesSel && mesSel.options.length <= 1) {
      CitaFacil.data.MESES.forEach(function (m) {
        var o = document.createElement("option");
        o.value = m;
        o.textContent = m.charAt(0).toUpperCase() + m.slice(1);
        mesSel.appendChild(o);
      });
      mesSel.onchange = function () {
        filtro.mes = mesSel.value;
        renderAnalytics();
      };
    }
    if (espSel && espSel.options.length <= 1) {
      CitaFacil.data.ESPECIALIDADES.forEach(function (e) {
        var o = document.createElement("option");
        o.value = e.id;
        o.textContent = e.nombre;
        espSel.appendChild(o);
      });
      espSel.onchange = function () {
        filtro.esp = espSel.value;
        renderAnalytics();
      };
    }
  }

  function renderAnalytics() {
    renderKPIs();
    renderBarChart();
    renderLineChart();
    renderTable();
  }

  function init() {
    populateFilters();
    renderLive();
    renderCitasLocales();
    renderAnalytics();

    var restore = document.getElementById("btn-restaurar");
    if (restore) {
      restore.onclick = function () {
        CitaFacil.ui.confirmDialog({
          title: "¿Restaurar datos demo?",
          message: "Se reemplazarán las citas guardadas en este dispositivo por dos citas de ejemplo.",
          confirmLabel: "Restaurar",
          danger: true
        }).then(function (yes) {
          if (!yes) return;
          CitaFacil.store.resetDemo();
          renderLive();
          renderCitasLocales();
          renderAnalytics();
          CitaFacil.ui.toast("Datos demo restaurados.", "success");
        });
      };
    }
  }

  CitaFacil.dashboard = { init: init, render: renderAnalytics };
})();
