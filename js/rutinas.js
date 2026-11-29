import { cargarDatosJSON,pintarCabecera,pintarFooter,filtrar,cerrarSession, crearDialogo, generarCookieLema, recuperarCookie } from "./auxiliar.js"
//LEMA PARA LOS COMPONENTES
const NAVEGADOR=[{"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Ejercicios","url":"../htmls/ejercicios.html"}
                
]
onload=async()=>{
    generarCookieLema()
    const LEMA= recuperarCookie("lema")
    const REDES = await cargarDatosJSON("../datos/redes.json")
    const USUARIO = JSON.parse(sessionStorage.getItem("usuario"))
    const RUTINAS = await cargarDatosJSON("../datos/rutinas.json")
    //RUTINAS DEL USUARIO
    let rutinasUsuario = filtrar(USUARIO,RUTINAS,"id_usuario")
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    document.querySelector("#rutinas").appendChild(pintarRutinas(rutinasUsuario))

    document.addEventListener("CerrarSesion",()=>{
        crearDialogo("¿Desea salir?",cerrarSession)
})
}

function pintarRutinas(rutinas){
    const FICHAS = document.createElement("fichas-app")
    FICHAS.fichas=rutinas
    FICHAS.enlace="../htmls/ejerciciosRutinas.html"
    FICHAS.campoID="id_rutina"
    return FICHAS  
}