// ==========================================
// LV ASSISTANT 4.0
// CONFIGURACION
// ==========================================

function guardarConfiguracion(datos){
 localStorage.setItem("lv_config",JSON.stringify(datos));
}

function cargarConfiguracion(){
 const cfg=localStorage.getItem("lv_config");
 return cfg?JSON.parse(cfg):{
   nombre:"",
   indicativo:"",
   patio:"",
   jefe:""
 };
}

function aplicarConfiguracion(){
 const c=cargarConfiguracion();
 if(document.getElementById("nombreUsuario")) document.getElementById("nombreUsuario").textContent=c.nombre;
 if(document.getElementById("indicativoUsuario")) document.getElementById("indicativoUsuario").textContent=c.indicativo;
 if(document.getElementById("patioUsuario")) document.getElementById("patioUsuario").textContent=c.patio;
}

document.addEventListener("DOMContentLoaded",aplicarConfiguracion);
