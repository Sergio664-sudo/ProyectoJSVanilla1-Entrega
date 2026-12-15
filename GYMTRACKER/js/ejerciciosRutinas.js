import { cargarDatosJSON,pintarCabecera,pintarFooter,crearDialogo,cerrarSession, generarCookieLema,recuperarCookie, filtrar } from "./auxiliar.js" 
import { readDatos,guardarDatos} from "./crud.js"
//ARRAY DE OBJETOS PARA PINTAR EL NAVEGADOR DE LA PAGINA ESTA INCRUSTADO EN EL HEADER
const NAVEGADOR=[
                {"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Crear Rutina","url":"../htmls/crearRutina.html"},
                {"texto":"Rutinas","url":"../htmls/rutinas.html"},
                {"texto":"Ejercicios","url":"../htmls/ejercicios.html"},
                {"texto":"Perfil","url":"../htmls/perfil.html"}
            ]

onload=async()=>{
    //CARGAR DATOS
    //DATOS DEL USUARIO
    const USUARIO = readDatos("usuario",sessionStorage)
    if(!USUARIO){
        window.location.href="../htmls/login.html"
        return null;
    }
    //ID DE LA RUTINA
    const parametros = new URLSearchParams(window.location.search);
    const idRutina = parametros.get("id");
    //TODAS LAS RUTINAS
    const RUTINAS = readDatos("rutinas",localStorage)
    //FILTRAMOS Y SELECCIONAMOS LA RUTINA QUE TENEMOS Q MOSTRAR
    let rutina = RUTINAS.find(rutina=> rutina.id_rutina == idRutina)
    if(!rutina){
        window.location.href="../htmls/rutinas.html"
        return null;
    }
    //CARGAMOS LAS RELACIONES DE RUTINAS Y EJERCICIOS
    const EJERCICIOSRUTINAS= readDatos("ejerciciosRutinas",localStorage)
    //CARGAMOS TODOS LOS EJERCICIOS
    const EJERCICIOS = readDatos("ejercicios",localStorage)
    //FILTRAMOS PARA RECUPERAR LOS ID_EJERCICIO DE LA RUTINA QUE NOS INTERESA
    let relacionesRutinas = filtrar(rutina,EJERCICIOSRUTINAS,"id_rutina")
    //RECUPERAMOS LOS DATOS DE LOS EJERCICIOS DE LA RUTINA SELECCIONADA POR EL USUARIO
    let ejerciciosRutina;
        if(!readDatos(`ejerciciosRutina${rutina.id_rutina}`,localStorage)){    
            ejerciciosRutina = EJERCICIOS.filter(ejercicio=>relacionesRutinas.some(rutina=>ejercicio.id_ejercicio == rutina.id_ejercicio))
            guardarDatos(`ejerciciosRutina${rutina.id_rutina}`,localStorage,JSON.stringify(ejerciciosRutina))
        }else{
            ejerciciosRutina=readDatos(`ejerciciosRutina${rutina.id_rutina}`,localStorage)
        }
    
    //FIN DE DATOS CARGADOS

    
    //GENERAMOS LA COOKIE PARA EL LEMA
    generarCookieLema()
    const LEMA =  recuperarCookie("lema")
    //REDES PARA PINTAR EL FOOTER
    const REDES = await cargarDatosJSON("../datos/redes.json")
    //PINTAR EL FOOTER Y EL HEADER
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    //PINTAMOS EL COMPONENTE DE LOS EJERCICIOS Q SON UNA TABLA
    document.querySelector("main").appendChild(pintarTablaEjercicios(ejerciciosRutina))
    
    if(comprobarSiEsMiRutina(rutina,USUARIO)){
        document.querySelector("main").appendChild(editarRutina(idRutina))
    }

    //FUNCION CERRAR SESION
    document.addEventListener("CerrarSesion",()=>{
        crearDialogo("¿Desea salir?",cerrarSession)
    })
}
//PINTAMOS LOS EJERCICIOS SIN EL ID NI LA URL (NO ESTAN EN LA BASE DE DATOS(EL JSON))
function pintarTablaEjercicios(ejerciciosRutina){
    const LISTASINID=ejerciciosRutina.map(({id_ejercicio,urlVideo,...ejerciciosinid})=>ejerciciosinid)
    const TABLA = document.createElement("tabla-app")
    TABLA.listaPintar=LISTASINID
    TABLA.filtro="grupoMuscular"
    TABLA.h1Mensaje="¡Empieza tu cambio!"
    return TABLA
}

//COMPROBAR RUTINA 
function comprobarSiEsMiRutina(rutina,usuario){
    return rutina.creador == usuario.id_usuario
}
//EDITAR RUTINA
function editarRutina(idRutina){
    const BOTONEDITAR=document.createElement("button")
    BOTONEDITAR.textContent="EDITAR TU RUTINA"
    BOTONEDITAR.classList="mi-rutina"
    BOTONEDITAR.addEventListener("click",()=>window.location.href=`editarRutina.html?id=${idRutina}`)
    return BOTONEDITAR
}
