// ==========================================
// LV ASSISTANT 4.0
// MOTOR
// ==========================================

const Motor={

 generar(tipo,datos){

   switch(tipo){

     case "ambulante":
       return crearAmbulante(datos);

     case "notificacion":
       return crearNotificacion(datos);

     default:
       return "Procedimiento no disponible.";

   }

 },

 copiar(tipo,datos){

   const texto=this.generar(tipo,datos);

   copiarTexto(texto);

   this.guardar(texto);

 },

 guardar(texto){

   let historial=JSON.parse(localStorage.getItem("historial"))||[];

   historial.unshift({
      fecha:obtenerFechaActual(),
      hora:obtenerHoraActual(),
      texto
   });

   localStorage.setItem("historial",JSON.stringify(historial));

 }

};

console.log("Motor iniciado.");
