import { cargarDatosJSON,pintarCabecera,pintarFooter,filtrar,cerrarSession, crearDialogo, generarCookieLema, recuperarCookie, recuperarDatosLocal, guardarDatosEnLocal } from "./auxiliar.js"
//LEMA PARA LOS COMPONENTES
const NAVEGADOR=[
                {"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Ejercicios","url":"../htmls/ejercicios.html"},
                {"texto":"Perfil","url":"../htmls/perfil.html"}
]
onload=async()=>{
    generarCookieLema()
    const LEMA= recuperarCookie("lema")
    const REDES = await cargarDatosJSON("../datos/redes.json")
    const USUARIO = JSON.parse(sessionStorage.getItem("usuario"))
    const RUTINAS = await cargarDatosJSON("../datos/rutinas.json")
    const RUTINASUSUARIOS=await cargarDatosJSON("../datos/rutinasUsuario.json")
    
    //RUTINAS DEL USUARIO
    if(!recuperarDatosLocal(`rutina${USUARIO.id_usuario}`)){
        let rutinasDelUsuario = RUTINASUSUARIOS.filter(rutinaUsuario=>rutinaUsuario.id_usuario == USUARIO.id_usuario)
        rutinasDelUsuario=RUTINAS.filter(rutina=>rutinasDelUsuario.some(rutinaUsuario=>rutinaUsuario.id_rutina==rutina.id_rutina))
        guardarDatosEnLocal(`rutina${USUARIO.id_usuario}`,JSON.stringify(rutinasDelUsuario))
    }
    let rutinasDelUsuario = JSON.parse(recuperarDatosLocal(`rutina${USUARIO.id_usuario}`))
    //RUTINAS QUE NO SON DEL USUARIO
    let rutinasNoDadoDeAlta=RUTINAS.filter(rutina=>rutinasDelUsuario.every(rutinaUsuario=>rutinaUsuario.id_rutina!=rutina.id_rutina)) 
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    document.querySelector("#rutinas").appendChild(pintarRutinasAlta(rutinasDelUsuario,USUARIO))
    document.querySelector("#rutinas").appendChild(pintarRutinas(rutinasNoDadoDeAlta,USUARIO))

    document.querySelectorAll("#rutinas").forEach(botoncito=>{
        botoncito.addEventListener("click",()=>{
            rutinasDelUsuario=JSON.parse(recuperarDatosLocal(`rutina${USUARIO.id_usuario}`))
            rutinasNoDadoDeAlta=RUTINAS.filter(rutina=>rutinasDelUsuario.every(rutinaUsuario=>rutinaUsuario.id_rutina!=rutina.id_rutina)) 
            document.querySelector("#rutinas").replaceChildren(pintarRutinasAlta(rutinasDelUsuario,USUARIO))
            document.querySelector("#rutinas").appendChild(pintarRutinas(rutinasNoDadoDeAlta,USUARIO))
        })        
    })

    document.addEventListener("CerrarSesion",()=>{
        crearDialogo("¿Desea salir?",cerrarSession)
})
}

function pintarRutinasAlta(rutinas,usuario){
    const FICHAS = document.createElement("fichas-app")
    FICHAS.mensajeFichas="MIS RUTINAS"
    FICHAS.fichas=rutinas
    FICHAS.enlace="../htmls/ejerciciosRutinas.html"
    FICHAS.campoID="id_rutina"
    FICHAS.crearBoton=true
    FICHAS.funcionBoton=eliminarRutinaLocal
    FICHAS.textoBoton="Dar de baja"
    FICHAS.usuario=usuario
    return FICHAS  
}
function pintarRutinas(rutinas,usuario){
    const FICHAS = document.createElement("fichas-app")
    FICHAS.mensajeFichas="OTRAS RUTINAS"
    FICHAS.fichas=rutinas
    FICHAS.enlace="../htmls/ejerciciosRutinas.html"
    FICHAS.campoID="id_rutina"
    FICHAS.crearBoton=true
    FICHAS.funcionBoton=guardarRutinaLocal
    FICHAS.textoBoton="Dar de alta"
    FICHAS.usuario=usuario
    return FICHAS  
}

function guardarRutinaLocal(ficha,usuario){
    let rutinasGuardadas=JSON.parse(recuperarDatosLocal(`rutina${usuario.id_usuario}`))
    if(rutinasGuardadas.some(rutina=>rutina.id_rutina == ficha.id_rutina)) return false;
    if(rutinasGuardadas){
        rutinasGuardadas.push(ficha)
        guardarDatosEnLocal(`rutina${usuario.id_usuario}`,JSON.stringify(rutinasGuardadas))
    }
}

function eliminarRutinaLocal(ficha,usuario){
    let rutinasGuardadas=JSON.parse(recuperarDatosLocal(`rutina${usuario.id_usuario}`))
    if(rutinasGuardadas.every(rutina=>rutina.id_rutina != ficha.id_rutina)) return false;
        if(rutinasGuardadas){
            rutinasGuardadas=rutinasGuardadas.filter(rutina=>rutina.id_rutina != ficha.id_rutina)
            guardarDatosEnLocal(`rutina${usuario.id_usuario}`,JSON.stringify(rutinasGuardadas))
    }
}