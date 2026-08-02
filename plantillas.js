// ==========================================
// LV ASSISTANT 4.0
// PLANTILLAS DE PROCEDIMIENTOS
// ==========================================

function crearAmbulante(datos){
return `*Procedimiento:*
Desalojo de comercio ambulante informal

*Detalles del procedimiento:*
A las ${datos.hora} hrs, con ${datos.detectado} se procede al desalojo de una persona que realizaba venta no autorizada (${datos.producto}).

*Lugar:*
${datos.lugar}

*Desalojada por:*
${datos.puerta}

*Realizado por:*
${datos.indicativo} - ${datos.patio}

*Jefe Cuadrante:*
${datos.jefe}`;
}

function crearNotificacion(datos){
return `*Notificación*\n\nFecha: ${datos.fecha}\nHora: ${datos.hora}\nDetalle:\n${datos.detalle}`;
}

console.log("Plantillas cargadas.");
