/* ============================================================
   CitaFácil — store.js
   Persistencia en localStorage: sesión, cuentas, citas,
   accesibilidad y contador de códigos.
   ============================================================ */
window.CitaFacil = window.CitaFacil || {};

(function () {
  "use strict";

  var KEY = "citafacil.v2";
  var ACCOUNTS_KEY = "citafacil.accounts.v2";

  var state = null;
  var accounts = null;

  function defaults() {
    return {
      usuario: null,
      citas: [],
      counter: 1000,
      seeded: false,
      accesibilidad: { grande: false, contraste: false, voz: false }
    };
  }

  function safeParse(raw) {
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function mergeAcc(a) {
    return {
      grande: !!(a && a.grande),
      contraste: !!(a && a.contraste),
      voz: !!(a && a.voz)
    };
  }

  function cargar() {
    var data = CitaFacil.data;
    var loaded = safeParse(localStorage.getItem(KEY));
    state = Object.assign(defaults(), loaded || {});
    state.accesibilidad = mergeAcc(state.accesibilidad);
    if (!Array.isArray(state.citas)) state.citas = [];

    accounts = safeParse(localStorage.getItem(ACCOUNTS_KEY)) || {};

    // Seed demo accounts once so login demo works even without registro.
    data.DEMO_ACCOUNTS.forEach(function (acc) {
      if (!accounts[acc.dni]) {
        accounts[acc.dni] = {
          dni: acc.dni,
          nombres: acc.nombres,
          apellidos: acc.apellidos,
          celular: acc.celular,
          correo: acc.correo,
          demo: true
        };
      }
    });

    // Seed a couple of demo citas once so the app has visible content.
    if (!state.seeded) {
      state.seeded = true;
      if (state.citas.length === 0) {
        sembrarCitasDemo();
      }
    }

    persistAll();
    return state;
  }

  function sembrarCitasDemo() {
    var data = CitaFacil.data;
    var fechas = data.proximasFechas(6);
    var f1 = data.toISO(fechas[1] || fechas[0]);
    var f2 = data.toISO(fechas[3] || fechas[0]);
    crearCita({
      dni: "12345678",
      paciente: "Rosa Quispe Flores",
      espId: "general",
      fecha: f1,
      hora: "09:00",
      medico: "Dra. Valeria Rojas",
      silencioso: true
    });
    crearCita({
      dni: "87654321",
      paciente: "Juan Pérez Vargas",
      espId: "odontologia",
      fecha: f2,
      hora: "11:00",
      medico: "Dr. Renzo Cabrera",
      silencioso: true
    });
  }

  function persistAll() {
    localStorage.setItem(KEY, JSON.stringify(state));
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  }

  function guardar() {
    persistAll();
  }

  /* ---------- Sesión ---------- */
  function getUsuario() {
    return state ? state.usuario : null;
  }

  function loginPaciente(dni) {
    if (!accounts[dni]) {
      return { ok: false, msg: "No encontramos una cuenta con ese DNI. Crea una cuenta para continuar." };
    }
    var acc = accounts[dni];
    state.usuario = {
      tipo: "paciente",
      dni: acc.dni,
      nombres: acc.nombres,
      apellidos: acc.apellidos,
      nombre: acc.nombres + " " + acc.apellidos,
      celular: acc.celular,
      correo: acc.correo
    };
    guardar();
    return { ok: true, usuario: state.usuario };
  }

  function loginAdmision(codigo) {
    if (codigo !== CitaFacil.data.ADMISION.codigo) {
      return { ok: false, msg: "Código de admisión no válido." };
    }
    state.usuario = {
      tipo: "admision",
      nombre: CitaFacil.data.ADMISION.nombre,
      cargo: CitaFacil.data.ADMISION.cargo
    };
    guardar();
    return { ok: true, usuario: state.usuario };
  }

  function logout() {
    state.usuario = null;
    guardar();
  }

  /* ---------- Cuentas / registro ---------- */
  function buscarCuenta(dni) {
    return accounts[dni] || null;
  }

  function registrar(datos) {
    var dni = (datos.dni || "").trim();
    if (!/^\d{8}$/.test(dni)) {
      return { ok: false, msg: "El DNI debe tener 8 dígitos." };
    }
    if (accounts[dni]) {
      return { ok: false, msg: "Ya existe una cuenta con ese DNI. Inicia sesión." };
    }
    if (!datos.nombres || !datos.apellidos) {
      return { ok: false, msg: "Completa nombres y apellidos." };
    }
    if (!/^9\d{8}$/.test((datos.celular || "").trim())) {
      return { ok: false, msg: "El celular debe tener 9 dígitos y empezar con 9." };
    }
    accounts[dni] = {
      dni: dni,
      nombres: datos.nombres.trim(),
      apellidos: datos.apellidos.trim(),
      celular: datos.celular.trim(),
      correo: (datos.correo || "").trim()
    };
    guardar();
    return { ok: true, cuenta: accounts[dni] };
  }

  function cuentas() {
    return accounts;
  }

  /* ---------- Accesibilidad ---------- */
  function getAccesibilidad() {
    return state.accesibilidad;
  }

  function setAccesibilidad(parcial) {
    state.accesibilidad = Object.assign({}, state.accesibilidad, parcial);
    guardar();
    return state.accesibilidad;
  }

  /* ---------- Citas ---------- */
  function nextCode() {
    state.counter = (state.counter || 1000) + 1;
    return "CF-" + state.counter;
  }

  function ocupados(espId, fecha, hora) {
    var n = 0;
    for (var i = 0; i < state.citas.length; i++) {
      var c = state.citas[i];
      if (c.estado === "activa" && c.espId === espId && c.fecha === fecha && c.hora === hora) {
        n++;
      }
    }
    return n;
  }

  function cuposDisponibles(espId, fecha, hora, sinteticos) {
    var cap = CitaFacil.data.CAPACIDAD;
    return Math.max(0, cap - (sinteticos || 0) - ocupados(espId, fecha, hora));
  }

  function tieneCitaActiva(dni, espId) {
    for (var i = 0; i < state.citas.length; i++) {
      var c = state.citas[i];
      if (c.estado === "activa" && c.dni === dni && c.espId === espId) return c;
    }
    return null;
  }

  function crearCita(p) {
    var esp = CitaFacil.data.getEspecialidad(p.espId);
    if (!esp) return { ok: false, msg: "Especialidad no válida." };

    var existente = tieneCitaActiva(p.dni, p.espId);
    if (existente && !p.permiteDuplicado) {
      return {
        ok: false,
        msg: "Ya tienes una cita activa en " + esp.nombre + " (" + existente.codigo + ")."
      };
    }

    var disp = cuposDisponibles(p.espId, p.fecha, p.hora, p.sinteticos || 0);
    if (disp <= 0 && !p.silencioso) {
      return { ok: false, msg: "Ese horario acaba de ocuparse. Elige otro." };
    }

    var cita = {
      codigo: nextCode(),
      dni: p.dni,
      paciente: p.paciente,
      espId: p.espId,
      especialidad: esp.nombre,
      color: esp.color,
      medico: p.medico,
      fecha: p.fecha,
      hora: p.hora,
      estado: "activa",
      creadoEn: new Date().toISOString()
    };
    state.citas.push(cita);
    guardar();
    return { ok: true, cita: cita };
  }

  function buscarPorCodigo(codigo) {
    var up = (codigo || "").toUpperCase();
    for (var i = 0; i < state.citas.length; i++) {
      if (state.citas[i].codigo === up) return state.citas[i];
    }
    return null;
  }

  function buscarCitas(query) {
    var q = (query || "").trim();
    if (!q) return getCitasDe(state.usuario && state.usuario.tipo === "paciente" ? state.usuario.dni : "");
    var up = q.toUpperCase();
    return state.citas.filter(function (c) {
      return c.dni === q || c.codigo === up;
    });
  }

  function getCitasDe(dni) {
    if (!dni) return state.citas.slice().sort(ordenar);
    return state.citas
      .filter(function (c) {
        return c.dni === dni;
      })
      .sort(ordenar);
  }

  function ordenar(a, b) {
    if (a.estado !== b.estado) return a.estado === "activa" ? -1 : 1;
    return (a.fecha + a.hora).localeCompare(b.fecha + b.hora);
  }

  function cancelarCita(codigo) {
    var c = buscarPorCodigo(codigo);
    if (!c) return { ok: false, msg: "No encontramos esa cita." };
    if (c.estado === "cancelada") return { ok: false, msg: "Esa cita ya estaba cancelada." };
    c.estado = "cancelada";
    c.canceladoEn = new Date().toISOString();
    guardar();
    return { ok: true, cita: c };
  }

  function contarActivas() {
    return state.citas.filter(function (c) {
      return c.estado === "activa";
    }).length;
  }

  function resetDemo() {
    state.citas = [];
    state.counter = 1000;
    state.seeded = true;
    sembrarCitasDemo();
    guardar();
  }

  CitaFacil.store = {
    cargar: cargar,
    guardar: guardar,
    getUsuario: getUsuario,
    loginPaciente: loginPaciente,
    loginAdmision: loginAdmision,
    logout: logout,
    buscarCuenta: buscarCuenta,
    registrar: registrar,
    cuentas: cuentas,
    getAccesibilidad: getAccesibilidad,
    setAccesibilidad: setAccesibilidad,
    getCitas: function () {
      return state.citas;
    },
    getCitasDe: getCitasDe,
    buscarCitas: buscarCitas,
    buscarPorCodigo: buscarPorCodigo,
    tieneCitaActiva: tieneCitaActiva,
    ocupados: ocupados,
    cuposDisponibles: cuposDisponibles,
    crearCita: crearCita,
    cancelarCita: cancelarCita,
    contarActivas: contarActivas,
    resetDemo: resetDemo
  };
})();
