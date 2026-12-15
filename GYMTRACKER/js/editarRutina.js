import { pintarCabecera,pintarFooter,generarCookieLema,recuperarCookie,cargarDatosJSON } from "./auxiliar.js"
import { crearDato,readDatos,borrarDato } from "./crud.js"
import { Rutina } from "../clases/rutinasClase.js"
//ATRIBUTOS / DATOS

//USUARIO
const USUARIO = readDatos("usuario",sessionStorage)
//ID RUTINA
const PARAMETROS = new URLSearchParams(window.location.search);
const IDRUTINA = PARAMETROS.get("id");
//RUTINA A EDITAR
const rutinas = readDatos("rutinas", localStorage) || []

const RUTINA = rutinas.find(
    rutina => rutina.id_rutina == IDRUTINA
)
//REDIRECCIONAMIENTO SI EL USUARIO NO ES EL CREADOR DE LA RUTINA
if(inicializar(USUARIO,RUTINA)){
    //NAVEGADOR
const NAVEGADOR=[
                {"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Crear Rutina","url":"../htmls/crearRutina.html"},
                {"texto":"Rutinas","url":"../htmls/rutinas.html"},
                {"texto":"Perfil","url":"../htmls/perfil.html"}
            ]
const RUTINAEDITAR = new Rutina (RUTINA.id_rutina,RUTINA.nombre,RUTINA.descripcion,RUTINA.fechaCreacion,RUTINA.diasSemana,RUTINA.imagen,RUTINA.creador)
//REDES
const REDES = await cargarDatosJSON("../datos/redes.json")
//LEMA
generarCookieLema()
const LEMA =recuperarCookie("lema")

//EJERCICIOSDELARUTINA
let ejerciciosRutina = readDatos(`ejerciciosRutina${IDRUTINA}`,localStorage)
//EJERCICIOSDISPONIBLES
let ejerciciosDisponibles=readDatos("ejercicios",localStorage).filter(ejercicio=>!ejerciciosRutina.some(ejercicioSelecionado=>ejercicioSelecionado.id_ejercicio == ejercicio.id_ejercicio))

//BOTON GUARDAR DATOS
const GUARDAR = document.createElement("button")
GUARDAR.textContent="GUARDAR CAMBIOS"
GUARDAR.classList="boton-guardar"
GUARDAR.addEventListener("click",()=>guardarRelaciones(ejerciciosRutina,RUTINAEDITAR))

//PINTADO
document.querySelector("main").appendChild(pintarSelector(ejerciciosRutina,ejerciciosDisponibles))
document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/login.html"))
document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
document.querySelector("main").appendChild(GUARDAR)
}
//CERRAR SESSION
document.addEventListener("CerrarSesion", () => {
    crearDialogo("¿Desea salir?", cerrarSession)
})
//FUNCIONES
function pintarSelector(seleccionados,disponibles){
    const SELECTOR = document.createElement("selector-app")
    SELECTOR.listaDisponibles=disponibles
    SELECTOR.listaSeleccionados=seleccionados
    SELECTOR.filtro="nombre"
    SELECTOR.parametroIdentificador="id_ejercicio"
    return SELECTOR
}

function guardarRelaciones(seleccionados,Rutina){
    let ejerciciosRutina = readDatos("ejerciciosRutinas",localStorage).filter(relacion=>relacion.id_rutina == Rutina.id_rutina)

    let ejerciciosABorrar = ejerciciosRutina.filter(ejercicio=>!seleccionados.some(seleccionado => seleccionado.id_ejercicio == ejercicio.id_ejercicio))
    ejerciciosABorrar.forEach(ejercicio => {
        borrarDato("ejerciciosRutinas",localStorage,"id_rutinaEjercicio",ejercicio.id_rutinaEjercicio)
        Rutina.eliminarEjercicio(ejerciciosRutina,ejercicio)
    });

    let ejerciciosAGuardar = seleccionados.filter(seleccionado=> !ejerciciosRutina.some(ejercicio=> seleccionado.id_ejercicio == ejercicio.id_ejercicio))
    let id = Math.max(0, ...readDatos("ejerciciosRutinas", localStorage).map(relacion => Number(relacion.id_rutinaEjercicio))) + 1
    ejerciciosAGuardar.forEach(ejercicio => {
        const RELACION = {
            "id_rutinaEjercicio":id++,
            "id_rutina" : Rutina.id_rutina,
            "id_ejercicio" : ejercicio.id_ejercicio
        }
        crearDato("ejerciciosRutinas",localStorage,RELACION)
        Rutina.añadirEjercicio(ejerciciosRutina,ejercicio)
    });
    window.location.href=`../htmls/ejerciciosRutinas.html?id=${Rutina.id_rutina}`
}

function inicializar(USUARIO,RUTINA){
    if(!USUARIO){
        window.location.href="../htmls/login.html"
        return false;
    }
    if(!RUTINA){
        window.location.href="../htmls/rutinas.html"
        return false;
    }
    if(USUARIO.id_usuario != RUTINA.creador){
    window.location.href="../htmls/rutinas.html"
    return false;
    }
    return true;
}
