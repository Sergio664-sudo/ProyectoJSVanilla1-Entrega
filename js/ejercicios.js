import { generarCookieLema,recuperarCookie,cargarDatosJSON,pintarCabecera,pintarFooter,crearDialogo,cerrarSession } from "./auxiliar.js"
import { readDatos, recuperarDatos } from "./crud.js"
//ARRAY DE OBJETOS PARA PINTAR EL NAVEGADOR DE LA PAGINA ESTA INCRUSTADO EN EL HEADER
const NAVEGADOR=[
                {"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Crear Rutina","url":"../htmls/crearRutina.html"},
                {"texto":"Rutinas","url":"../htmls/rutinas.html"},
                {"texto":"Perfil","url":"../htmls/perfil.html"}
            ]

onload=async()=>{
    //USUARIO CON SESION ABIERTA
    const USUARIO = readDatos("usuario",sessionStorage)
    //SI NO ESTA EN SESSION PARA EL LOGIN
    if(!USUARIO){
        window.location.href="../htmls/login.html"
        return null;
    }
    //GENERAR EL LEMA CON UNA COOKIE
    generarCookieLema()
    const LEMA= recuperarCookie("lema")
    //GENERAR LAS REDES PARA EL FOOTER
    const REDES = await cargarDatosJSON("../datos/redes.json")
    
    //CARGA DE LOS EJERCICIOS
    const EJERCICIOS = JSON.parse(recuperarDatos("ejercicios",localStorage))
    
    //PINTAR FOOTER Y HEADER
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    //CERRAR SESION
    document.addEventListener("CerrarSesion",()=>{
        crearDialogo("¿Desea salir?",cerrarSession)
    })
    //MOSTRAR LOS EJERCICIOS SIN ID NI URL
    const EJERCICIOSAMOSTRAR = EJERCICIOS.map(({id_ejercicio,urlVideo, ...ejercicio})=>ejercicio)
    //PINTAR EL COMPONENTE
    document.querySelector("main").appendChild(pintarEjercicios(EJERCICIOSAMOSTRAR))
}
//GENERAR EL COMPONENTE
function pintarEjercicios(ejercicios){
    const TABLAEJERCICIOS=document.createElement("tabla-app")
    TABLAEJERCICIOS.listaPintar=ejercicios
    TABLAEJERCICIOS.filtro="grupoMuscular"
    TABLAEJERCICIOS.h1Mensaje="NUESTROS EJERCICIOS"
    return TABLAEJERCICIOS;
}

