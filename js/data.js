/* ============================================================
   CitaFácil — data.js
   Catálogo sintético: líneas de atención (especialidades),
   médicos, horarios, cuentas demo y registros analíticos.
   ============================================================ */
window.CitaFacil = window.CitaFacil || {};

(function () {
  "use strict";

  var ESPECIALIDADES = [
    {
      id: "general",
      nombre: "Medicina General",
      inicial: "MG",
      color: "#1e8567",
      desc: "Control general, diagnóstico y derivaciones."
    },
    {
      id: "pediatria",
      nombre: "Pediatría",
      inicial: "PD",
      color: "#2b56d6",
      desc: "Niñas, niños y adolescentes."
    },
    {
      id: "ginecologia",
      nombre: "Ginecología y Obstetricia",
      inicial: "GO",
      color: "#cf2736",
      desc: "Salud de la mujer y control prenatal."
    },
    {
      id: "odontologia",
      nombre: "Odontología",
      inicial: "OD",
      color: "#b57800",
      desc: "Salud bucal y tratamientos dentales."
    },
    {
      id: "nutricion",
      nombre: "Nutrición",
      inicial: "NU",
      color: "#7a3fa0",
      desc: "Evaluación y planes alimentarios."
    },
    {
      id: "psicologia",
      nombre: "Psicología",
      inicial: "PS",
      color: "#0d7d92",
      desc: "Acompañamiento emocional."
    }
  ];

  var MEDICOS = {
    general: ["Dra. Valeria Rojas", "Dr. Marco Bustamante", "Dra. Silvia Paredes"],
    pediatria: ["Dra. Carolina Loayza", "Dr. Iván Chávez"],
    ginecologia: ["Dra. Mónica Salazar", "Dra. Ana Beltrán"],
    odontologia: ["Dr. Renzo Cabrera", "Dra. Fiorella Vega"],
    nutricion: ["Lic. Daniela Soto", "Lic. Jorge Ramírez"],
    psicologia: ["Ps. Camila Ferrer", "Ps. Andrés Huamán"]
  };

  var HORAS = [
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "12:00", "14:00", "14:30", "15:00",
    "15:30", "16:00", "16:30"
  ];

  var CAPACIDAD = 4;

  var DEMO_ACCOUNTS = [
    { dni: "12345678", nombres: "Rosa", apellidos: "Quispe Flores", celular: "987654321", correo: "rosa@demo.pe" },
    { dni: "87654321", nombres: "Juan", apellidos: "Pérez Vargas", celular: "912345678", correo: "juan@demo.pe" },
    { dni: "11223344", nombres: "Lucía", apellidos: "Mamani Cruz", celular: "998877665", correo: "lucia@demo.pe" }
  ];

  var ADMISION = { codigo: "ADM-01", nombre: "Admisión", cargo: "Jefa de Admisión" };

  var MESES = ["setiembre", "octubre", "noviembre", "diciembre"];

  /* Deterministic pseudo-random in [0,1) keyed by a string. */
  function seed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 10000) / 10000;
  }

  function getEspecialidad(id) {
    for (var i = 0; i < ESPECIALIDADES.length; i++) {
      if (ESPECIALIDADES[i].id === id) return ESPECIALIDADES[i];
    }
    return null;
  }

  /* Next N bookable dates from today, skipping Sundays. */
  function proximasFechas(n) {
    var out = [];
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    while (out.length < n) {
      if (d.getDay() !== 0) {
        out.push(new Date(d.getTime()));
      }
      d.setDate(d.getDate() + 1);
    }
    return out;
  }

  function pad(n) {
    return n < 10 ? "0" + n : "" + n;
  }

  function toISO(date) {
    return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
  }

  /* Base slot list for a date + specialty. Synthetic occupancy is
     deterministic; real bookings are added by the store. */
  function slots(fechaISO, espId) {
    var meds = MEDICOS[espId] || MEDICOS.general;
    var out = [];
    for (var i = 0; i < HORAS.length; i++) {
      var hora = HORAS[i];
      var key = espId + "|" + fechaISO + "|" + hora;
      var sinteticos = Math.floor(seed(key) * 3); // 0..2 of 4 taken by "others"
      out.push({
        hora: hora,
        medico: meds[i % meds.length],
        capacidad: CAPACIDAD,
        sinteticos: sinteticos
      });
    }
    return out;
  }

  /* Synthetic analytics: 12 weeks x 6 specialties. */
  var REGISTROS = [];
  (function buildAnalytics() {
    for (var w = 1; w <= 12; w++) {
      var mes = w <= 4 ? "setiembre" : w <= 8 ? "octubre" : w <= 11 ? "noviembre" : "diciembre";
      for (var e = 0; e < ESPECIALIDADES.length; e++) {
        var id = ESPECIALIDADES[e].id;
        var digital = 42 + Math.round(seed(w + "|d|" + id) * 48);
        var presencial = Math.round(digital * (0.35 + seed(w + "|p|" + id) * 0.55));
        var ocupacion = 68 + Math.round(seed(w + "|o|" + id) * 30);
        var inasistencia = 3 + Math.round(seed(w + "|i|" + id) * 14);
        REGISTROS.push({
          semana: w,
          mes: mes,
          especialidad: id,
          digital: digital,
          presencial: presencial,
          ocupacion: ocupacion,
          inasistencia: inasistencia
        });
      }
    }
  })();

  CitaFacil.data = {
    ESPECIALIDADES: ESPECIALIDADES,
    MEDICOS: MEDICOS,
    HORAS: HORAS,
    CAPACIDAD: CAPACIDAD,
    DEMO_ACCOUNTS: DEMO_ACCOUNTS,
    ADMISION: ADMISION,
    MESES: MESES,
    REGISTROS: REGISTROS,
    getEspecialidad: getEspecialidad,
    proximasFechas: proximasFechas,
    toISO: toISO,
    slots: slots,
    seed: seed
  };
})();
