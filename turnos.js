// ==========================================
// LV ASSISTANT 4.0
// TURNOS
// ==========================================

const TURNOS = [
"M","M","M","M","M","M",
"T","T","T","T","T","T","T",
"N","N","N","N","N","N","N",
"L","L"
];

function obtenerTurno(indice){
    return TURNOS[indice % TURNOS.length];
}

function nombreTurno(codigo){
    switch(codigo){
        case "M":
            return "🌅 Mañana (07:00 - 14:30)";
        case "T":
            return "🌇 Tarde (14:30 - 22:00)";
        case "N":
            return "🌙 Noche (22:00 - 07:00)";
        default:
            return "😎 Libre";
    }
}

const hoy=new Date();
const inicio=new Date("2026-08-03");
const dias=Math.floor((hoy-inicio)/(1000*60*60*24));
const codigo=obtenerTurno(Math.max(0,dias));

const etiqueta=document.getElementById("turnoHoy");
if(etiqueta){
 etiqueta.textContent=nombreTurno(codigo);
}
