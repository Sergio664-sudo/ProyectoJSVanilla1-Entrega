import { cargarDatosJSON,pintarCabecera,pintarFooter,crearDialogo,cerrarSession, generarCookieLema,recuperarCookie, filtrar } from "./auxiliar.js" 

const NAVEGADOR=[
                {"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Rutinas","url":"../htmls/rutinas.html"},
                {"texto":"Ejercicios","url":"../htmls/ejercicios.html"},
                {"texto":"Perfil","url":"../htmls/perfil.html"}
            ]

onload=async()=>{
    //CARGAR DATOS

    //DATOS DEL USUARIO
    const USUARIO = JSON.parse(sessionStorage.getItem("usuario"))
    //ID DE LA RUTINA
    const parametros = new URLSearchParams(window.location.search);
    const idRutina = parametros.get("id");
    //TODAS LAS RUTINAS
    const RUTINAS = await cargarDatosJSON("../datos/rutinas.json")
    //FILTRAMOS Y SELECCIONAMOS LA RUTINA QUE TENEMOS Q MOSTRAR
    let rutina = RUTINAS.find(rutina=> rutina.id_rutina == idRutina)
    //CARGAMOS LAS RELACIONES DE RUTINAS Y EJERCICIOS
    const EJERCICIOSRUTINAS= await cargarDatosJSON("../datos/rutinasEjercicios.json")
    //CARGAMOS TODOS LOS EJERCICIOS
    const EJERCICIOS = await cargarDatosJSON("../datos/ejercicios.json")
    //FILTRAMOS PARA RECUPERAR LOS ID_EJERCICIO DE LA RUTINA QUE NOS INTERESA
    let relacionesRutinas = filtrar(rutina,EJERCICIOSRUTINAS,"id_rutina")
    //RECUPERAMOS LOS DATOS DE LOS EJERCICIOS DE LA RUTINA SELECCIONADA POR EL USUARIO
    let ejerciciosRutina=EJERCICIOS.filter(ejercicio=>relacionesRutinas.some(rutina=>ejercicio.id_ejercicio == rutina.id_ejercicio))
    
    //FIN DE DATOS CARGADOS

    generarCookieLema()
    const LEMA =  recuperarCookie("lema")
    const REDES = await cargarDatosJSON("../datos/redes.json")
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    document.querySelector("header").appendChild(pintarTablaEjercicios(ejerciciosRutina))

    document.addEventListener("CerrarSesion",()=>{
        crearDialogo("¿Desea salir?",cerrarSession)
    })
}

function pintarTablaEjercicios(ejerciciosRutina){
    const LISTASINID=ejerciciosRutina.map(({id_ejercicio,urlVideo,...ejerciciosinid})=>ejerciciosinid)
    const TABLA = document.createElement("tabla-app")
    TABLA.listaPintar=LISTASINID
    TABLA.filtro="grupoMuscular"
    TABLA.h1Mensaje="¡Empieza tu cambio!"
    return TABLA
}

