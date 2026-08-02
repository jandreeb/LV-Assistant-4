function generarNotificacion(){
const d={fecha:obtenerFechaActual(),hora:obtenerHoraActual(),detalle:document.getElementById('detalleNotificacion')?.value||'',indicativo:cargarConfiguracion().indicativo,patio:cargarConfiguracion().patio,jefe:cargarConfiguracion().jefe};
const t=`*NOTIFICACIÓN*\n\nFecha: ${d.fecha}\nHora: ${d.hora}\nDetalle: ${d.detalle}\n\nRealiza: ${d.indicativo} - ${d.patio}\nJefe: ${d.jefe}`;
copiarTexto(t);
}