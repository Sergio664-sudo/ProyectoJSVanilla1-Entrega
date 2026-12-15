import { cargarDatosJSON,pintarCabecera,pintarFooter,generarCookieLema,recuperarCookie,crearDialogo,cerrarSession, modificarSuPerfil } from "./auxiliar.js"
import { readDato, readDatos } from "./crud.js"
//ARRAY DE OBJETOS PARA PINTAR EL NAVEGADOR DE LA PAGINA ESTA INCRUSTADO EN EL HEADER
const NAVEGADOR=[
                {"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Crear Rutina","url":"../htmls/crearRutina.html"},
                {"texto":"Rutinas","url":"../htmls/rutinas.html"},
                {"texto":"Ejercicios","url":"../htmls/ejercicios.html"}
            ]

onload=async()=>{
    //USUARIO QUE ESTA ACTUALMENTE EN SESION
    const USUARIO = readDatos("usuario",sessionStorage)
    //SI NO EXISTE PARA EL LOGIN
    if(!USUARIO){
        window.location.href="../htmls/login.html"
        return null;
    }
    //COOKIE PARA EL LEMA
    generarCookieLema()
    const LEMA =  recuperarCookie("lema")
    //REDES PARA PINTAR EL FOOTER
    const REDES = await cargarDatosJSON("../datos/redes.json")
    //PINTAR HEADER Y FOOTER
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    //USUARIO SIN ID PARA PINTAR EL PERFIL
    let {id_usuario, ...usuarioSinId}= USUARIO
    //PINTAMOS EL PERFIL
    document.querySelector("main").appendChild(pintarPerfil(usuarioSinId,USUARIO.id_usuario))
    //FUNCION MODIFICARPERFIL
    document.querySelector("perfil-app").addEventListener("modificarSuPerfil",(event)=>{
        let usuarioCompleto=readDato("usuarios",localStorage,"id_usuario",event.detail)
        modificarSuPerfil(usuarioCompleto)
    })
    //FUNCION PARA CERRAR SESION
    document.addEventListener("CerrarSesion",()=>{
        crearDialogo("¿Desea salir?",cerrarSession)
    })
}
//PINTAMOS EL PERFIL PASANDO SUS ATRIBUTOS
function pintarPerfil(user,id){
    const FICHAPERFIL = document.createElement("perfil-app")
    FICHAPERFIL.perfil=user
    FICHAPERFIL.nombreUsuario="nombre"
    FICHAPERFIL.buscador=id
    return FICHAPERFIL
}


