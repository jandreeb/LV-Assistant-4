// ==========================================
// LV ASSISTANT 4.0
// AMBULANTE
// ==========================================

function generarAmbulante(){

 const datos = {

   hora: obtenerHoraActual(),
   detectado: "patrullaje preventivo",
   producto: document.getElementById("productoAmbulante")?.value || "",
   lugar: document.getElementById("lugarAmbulante")?.value || "",
   puerta: document.getElementById("puertaAmbulante")?.value || "",
   indicativo: cargarConfiguracion().indicativo,
   patio: cargarConfiguracion().patio,
   jefe: cargarConfiguracion().jefe

 };

 Motor.copiar("ambulante", datos);

 mostrarMensaje("✅ Procedimiento de ambulante generado.");

}

const btn=document.getElementById("btnAmbulante");

if(btn){

 btn.addEventListener("click",generarAmbulante);

}
