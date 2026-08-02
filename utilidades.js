// ==========================================
// LV ASSISTANT 4.0
// UTILIDADES
// ==========================================

function copiarTexto(texto){
    navigator.clipboard.writeText(texto)
    .then(()=>alert("✅ Copiado al portapapeles"))
    .catch(()=>alert("❌ No fue posible copiar."));
}

function obtenerHoraActual(){
    const ahora=new Date();
    return ahora.toLocaleTimeString("es-CL",{
        hour:"2-digit",
        minute:"2-digit"
    });
}

function obtenerFechaActual(){
    return new Date().toLocaleDateString("es-CL");
}

function mostrarMensaje(msg){
    alert(msg);
}

console.log("Utilidades cargadas.");
