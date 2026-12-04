import { cargarDatosJSON,pintarCabecera,pintarFooter,cerrarSession, crearDialogo, generarCookieLema, recuperarCookie  } from "./auxiliar.js"
import { borrarDato, crearDato, guardarDatos, readDato, readDatos, recuperarDatos } from "./crud.js"
//ARRAY DE OBJETOS PARA PINTAR EL NAVEGADOR DE LA PAGINA ESTA INCRUSTADO EN EL HEADER
const NAVEGADOR=[
                {"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Crear Rutina","url":"../htmls/crearRutina.html"},
                {"texto":"Ejercicios","url":"../htmls/ejercicios.html"},
                {"texto":"Perfil","url":"../htmls/perfil.html"}
]
onload=async()=>{
    //GENERAMOS LA COOKIE
    generarCookieLema()
    const LEMA= recuperarCookie("lema")
    const REDES = await cargarDatosJSON("../datos/redes.json")
    const USUARIO = JSON.parse(recuperarDatos("usuario",sessionStorage))
    //COMPROBAMOS USUARIO
    if(!USUARIO){
        window.location.href="../htmls/login.html"
        return null;
    }  
    //CARGAMOS LAS RUTINAS Y LAS RUTINAS DEL USUARIO (SOLO SIRVE PARA RELACIONAR RUTINAS CON USUARIO ACTUALMENTE (TABLA INTERMEDIA N,M))
    if(!readDatos("rutinas",localStorage)){
        const RUTINAS = await cargarDatosJSON("../datos/rutinas.json")
        guardarDatos("rutinas",localStorage,JSON.stringify(RUTINAS))
    }
    const RUTINAS = readDatos(`rutinas`,localStorage)
    if(!readDatos("rutinasUsuario",localStorage)){
        const RUTINASUSUARIOS=await cargarDatosJSON("../datos/rutinasUsuario.json")
        guardarDatos("rutinasUsuario",localStorage,JSON.stringify(RUTINASUSUARIOS))
    }
    const RUTINASUSUARIOS = readDatos(`rutinasUsuario`,localStorage)
    //CARGAR TODOS LOS EJERCICIOS EN LOCAL Y LA REALCACION DE EJERCICIOS Y RUTINAS
    if(!readDatos("ejercicios",localStorage)){
        const EJERCICIOS = await cargarDatosJSON("../datos/ejercicios.json")
        guardarDatos("ejercicios",localStorage,JSON.stringify(EJERCICIOS))
    }
    if(!readDatos("ejerciciosRutinas",localStorage)){
        const EJERCICIOSRUTINAS= await cargarDatosJSON("../datos/rutinasEjercicios.json")
        guardarDatos("ejerciciosRutinas",localStorage,JSON.stringify(EJERCICIOSRUTINAS))
    }
    //RECUPERAMOS SUS RUTINAS
    if(!readDatos(`rutinasUsuario${USUARIO.id_usuario}`,localStorage)){
        let rutinasDelUsuario = RUTINASUSUARIOS.filter(rutinasUsuario =>
            rutinasUsuario.id_usuario == USUARIO.id_usuario
        )
        rutinasDelUsuario = RUTINAS.filter(rutina =>
            rutinasDelUsuario.some(rutinasUsuario =>
                rutinasUsuario.id_rutina == rutina.id_rutina
            )
        )
        guardarDatos(`rutinasUsuario${USUARIO.id_usuario}`,localStorage,JSON.stringify(rutinasDelUsuario))
    }
    let rutinasDelUsuario = readDatos(`rutinasUsuario${USUARIO.id_usuario}`,localStorage)
    //RUTINAS QUE NO SON DEL USUARIO
    let rutinasNoDadoDeAlta=RUTINAS.filter(rutina=>rutinasDelUsuario.every(rutinasUsuario=>rutinasUsuario.id_rutina!=rutina.id_rutina)) 
    //FOOTER HEADER
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    //FUNCION PARA PINTAR LAS RUTINAS DEL USUARIO Y LAS QUE NO ESTA DADO DE ALTA
    pintarTodasRutinas(USUARIO,rutinasDelUsuario,rutinasNoDadoDeAlta)
    //AGREGAR O DAR DE BAJA DEPENDE DEL BOTON
    document.querySelectorAll("#rutinas").forEach(botoncito=>{
        botoncito.addEventListener("click",()=>{
            rutinasDelUsuario = readDatos(`rutinasUsuario${USUARIO.id_usuario}`,localStorage)
            rutinasNoDadoDeAlta=RUTINAS.filter(rutina=>rutinasDelUsuario.every(rutinasUsuario=>rutinasUsuario.id_rutina!=rutina.id_rutina)) 
            pintarTodasRutinas(USUARIO,rutinasDelUsuario,rutinasNoDadoDeAlta)
        })        
    })
    //CERRAR SESION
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
    //LA FUNCION DEL BOTON ESTA AQUI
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
    //FUNCION DEL BOTON
    FICHAS.funcionBoton=guardarRutinaLocal
    FICHAS.textoBoton="Dar de alta"
    FICHAS.usuario=usuario
    return FICHAS  
}
//DAR DE ALTA FUNCION
function guardarRutinaLocal(ficha,usuario){
        if(readDato(`rutinasUsuario${usuario.id_usuario}`,localStorage,"id_rutina",ficha.id_rutina)) return false;
        crearDato(`rutinasUsuario${usuario.id_usuario}`,localStorage,ficha)     
}
//DAR DE BAJA FUNCION
function eliminarRutinaLocal(ficha,usuario){
        if(!readDato(`rutinasUsuario${usuario.id_usuario}`,localStorage,"id_rutina",ficha.id_rutina)) return false;
        borrarDato(`rutinasUsuario${usuario.id_usuario}`,localStorage,"id_rutina",ficha.id_rutina)       
}
//PINTAR AMBAS RUTINAS ALTA Y NO MATRICULADO
function pintarTodasRutinas(USUARIO,rutinasDelUsuario,rutinasNoDadoDeAlta){
            document.querySelector("#rutinas").replaceChildren(pintarRutinasAlta(rutinasDelUsuario,USUARIO))
            document.querySelector("#rutinas").appendChild(pintarRutinas(rutinasNoDadoDeAlta,USUARIO))
}