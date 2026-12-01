import { generarCookieLema,recuperarCookie,cargarDatosJSON,pintarCabecera,pintarFooter,crearDialogo,cerrarSession } from "./auxiliar.js"
import { readDatos } from "./crud.js"

const NAVEGADOR=[
                {"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Rutinas","url":"../htmls/rutinas.html"},
                {"texto":"Perfil","url":"../htmls/perfil.html"}
            ]

onload=async()=>{
    generarCookieLema()
    const LEMA= recuperarCookie("lema")
    const REDES = await cargarDatosJSON("../datos/redes.json")
    const USUARIO = readDatos("usuario",sessionStorage)
    if(!USUARIO){
        window.location.href="../htmls/login.html"
        return null;
    }
    const EJERCICIOS = await cargarDatosJSON("../datos/ejercicios.json")
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    document.addEventListener("CerrarSesion",()=>{
        crearDialogo("¿Desea salir?",cerrarSession)
    })
    const EJERCICIOSAMOSTRAR = EJERCICIOS.map(({id_ejercicio,urlVideo, ...ejercicio})=>ejercicio)
    document.querySelector("main").appendChild(pintarEjercicios(EJERCICIOSAMOSTRAR))
}

function pintarEjercicios(ejercicios){
    const TABLAEJERCICIOS=document.createElement("tabla-app")
    TABLAEJERCICIOS.listaPintar=ejercicios
    TABLAEJERCICIOS.filtro="grupoMuscular"
    TABLAEJERCICIOS.h1Mensaje="NUESTROS EJERCICIOS"
    return TABLAEJERCICIOS;
}

