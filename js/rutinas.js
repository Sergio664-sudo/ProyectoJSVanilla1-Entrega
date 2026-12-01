import { cargarDatosJSON,pintarCabecera,pintarFooter,cerrarSession, crearDialogo, generarCookieLema, recuperarCookie  } from "./auxiliar.js"
import { borrarDato, crearDato, guardarDatos, readDato, readDatos, recuperarDatos } from "./crud.js"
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
    const USUARIO = JSON.parse(recuperarDatos("usuario",sessionStorage))

    if(!USUARIO){
        window.location.href="../htmls/login.html"
        return null;
    }  
    const RUTINAS = await cargarDatosJSON("../datos/rutinas.json")
    const RUTINASUSUARIOS=await cargarDatosJSON("../datos/rutinasUsuario.json")
    
    //RUTINAS DEL USUARIO
    if(!readDatos(`rutina${USUARIO.id_usuario}`,localStorage)){    
        let rutinasDelUsuario = RUTINASUSUARIOS.filter(rutinaUsuario=>rutinaUsuario.id_usuario == USUARIO.id_usuario)
        rutinasDelUsuario=RUTINAS.filter(rutina=>rutinasDelUsuario.some(rutinaUsuario=>rutinaUsuario.id_rutina==rutina.id_rutina))
        guardarDatos(`rutina${USUARIO.id_usuario}`,localStorage,JSON.stringify(rutinasDelUsuario))
    }
    let rutinasDelUsuario = readDatos(`rutina${USUARIO.id_usuario}`,localStorage)
   
    //RUTINAS QUE NO SON DEL USUARIO
    let rutinasNoDadoDeAlta=RUTINAS.filter(rutina=>rutinasDelUsuario.every(rutinaUsuario=>rutinaUsuario.id_rutina!=rutina.id_rutina)) 
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    pintarTodasRutinas(USUARIO,rutinasDelUsuario,rutinasNoDadoDeAlta)

    document.querySelectorAll("#rutinas").forEach(botoncito=>{
        botoncito.addEventListener("click",()=>{
            rutinasDelUsuario = readDatos(`rutina${USUARIO.id_usuario}`,localStorage)
            rutinasNoDadoDeAlta=RUTINAS.filter(rutina=>rutinasDelUsuario.every(rutinaUsuario=>rutinaUsuario.id_rutina!=rutina.id_rutina)) 
            pintarTodasRutinas(USUARIO,rutinasDelUsuario,rutinasNoDadoDeAlta)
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
        if(readDato(`rutina${usuario.id_usuario}`,localStorage,"id_rutina",ficha.id_rutina)) return false;
        crearDato(`rutina${usuario.id_usuario}`,localStorage,ficha)     
}

function eliminarRutinaLocal(ficha,usuario){
        if(!readDato(`rutina${usuario.id_usuario}`,localStorage,"id_rutina",ficha.id_rutina)) return false;
        borrarDato(`rutina${usuario.id_usuario}`,localStorage,"id_rutina",ficha.id_rutina)       
}
function pintarTodasRutinas(USUARIO,rutinasDelUsuario,rutinasNoDadoDeAlta){
            document.querySelector("#rutinas").replaceChildren(pintarRutinasAlta(rutinasDelUsuario,USUARIO))
            document.querySelector("#rutinas").appendChild(pintarRutinas(rutinasNoDadoDeAlta,USUARIO))
}