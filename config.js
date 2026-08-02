// ==========================================
// LV ASSISTANT 4.0
// CONFIGURACIÓN GENERAL
// ==========================================

const CONFIG = {
    app: "LV Assistant 4.0",
    version: "4.0.0",
    empresa: "Seguridad Lo Valledor",
    autor: "Andrés Bolaños",
    nombre: "Control",
    jefeMercado: "Pendiente",
    historialMaximo: 100,
    debug: true
};

if (CONFIG.debug) {
    console.log(`${CONFIG.app} v${CONFIG.version} iniciado correctamente`);
}
