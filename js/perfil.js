import { cargarDatosJSON,pintarCabecera,pintarFooter,generarCookieLema,recuperarCookie,crearDialogo,cerrarSession } from "./auxiliar.js"

const NAVEGADOR=[
                {"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Rutinas","url":"../htmls/rutinas.html"},
                {"texto":"Ejercicios","url":"../htmls/ejercicios.html"}
            ]

onload=async()=>{

    const USUARIO = JSON.parse(sessionStorage.getItem("usuario"))
    generarCookieLema()
    const LEMA =  recuperarCookie("lema")
    const REDES = await cargarDatosJSON("../datos/redes.json")
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    document.querySelector("main").appendChild(pintarPerfil(USUARIO))
    document.addEventListener("CerrarSesion",()=>{
        crearDialogo("¿Desea salir?",cerrarSession)
    })
}

function pintarPerfil(user){
    const FICHAPERFIL = document.createElement("perfil-app")
    FICHAPERFIL.perfil=user
    FICHAPERFIL.nombreUsuario="nombre"
    return FICHAPERFIL
}


