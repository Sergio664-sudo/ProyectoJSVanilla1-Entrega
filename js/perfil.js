import { cargarDatosJSON,pintarCabecera,pintarFooter,generarCookieLema,recuperarCookie,crearDialogo,cerrarSession, modificarSuPerfil } from "./auxiliar.js"
import { readDato, readDatos } from "./crud.js"

const NAVEGADOR=[
                {"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Rutinas","url":"../htmls/rutinas.html"},
                {"texto":"Ejercicios","url":"../htmls/ejercicios.html"}
            ]

onload=async()=>{
    const USUARIO = readDatos("usuario",sessionStorage)
    console.log(USUARIO)

    if(!USUARIO){
        window.location.href="../htmls/login.html"
        return null;
    }
    generarCookieLema()
    const LEMA =  recuperarCookie("lema")
    const REDES = await cargarDatosJSON("../datos/redes.json")
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    let {id_usuario, ...usuarioSinId}= USUARIO
    document.querySelector("main").appendChild(pintarPerfil(usuarioSinId,USUARIO.id_usuario))
    document.querySelector("perfil-app").addEventListener("modificarSuPerfil",(event)=>{

        let usuarioCompleto=readDato("usuarios",localStorage,"id_usuario",event.detail)
        modificarSuPerfil(usuarioCompleto)
    })
    document.addEventListener("CerrarSesion",()=>{
        crearDialogo("¿Desea salir?",cerrarSession)
    })
}

function pintarPerfil(user,id){
    const FICHAPERFIL = document.createElement("perfil-app")
    FICHAPERFIL.perfil=user
    FICHAPERFIL.nombreUsuario="nombre"
    FICHAPERFIL.buscador=id
    return FICHAPERFIL
}


