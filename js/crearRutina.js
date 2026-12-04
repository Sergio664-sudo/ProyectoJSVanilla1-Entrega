import { cargarDatosJSON,generarCookieLema,recuperarCookie,pintarCabecera,pintarFooter } from "./auxiliar.js"
import {crearDato, guardarDatos, readDatos, recuperarDatos } from "./crud.js"
import {Rutina} from "../clases/rutinasClase.js"

const NAVEGADOR=[
                {"texto":"Inicio","url":"../htmls/rutinas.html"},
                {"texto":"Rutinas","url":"../htmls/rutinas.html"},
                {"texto":"Ejercicios","url":"../htmls/ejercicios.html"},
                {"texto":"Perfil","url":"../htmls/perfil.html"}
            ]

onload=async()=>{
    //USUARIO CON SESION ABIERTA
    const USUARIO = readDatos("usuario",sessionStorage)
    //SI NO ESTA EN SESSION PARA EL LOGIN
    if(!USUARIO){
        window.location.href="../htmls/login.html"
        return null;
    }
    //GENERAR EL LEMA CON UNA COOKIE
    generarCookieLema()
    const LEMA= recuperarCookie("lema")
    //GENERAR LAS REDES PARA EL FOOTER
    const REDES = await cargarDatosJSON("../datos/redes.json")
        
    document.querySelector("header").appendChild(pintarCabecera(LEMA,NAVEGADOR,USUARIO,"../htmls/rutinas.html"))
    document.querySelector("footer").appendChild(pintarFooter(LEMA,REDES))
    document.querySelector("#contenedorSelector").appendChild(creadorRutina())
    document.querySelector(".boton-crear").addEventListener("click",(event)=>{
        event.preventDefault()
        let rutinaNueva=crearRutina(USUARIO)
        crearDato("rutinas",localStorage,rutinaNueva)
        crearDato(`rutinasUsuario${USUARIO.id_usuario}`,localStorage,rutinaNueva)
        crearDato("rutinasUsuario",localStorage,crearRelacionRutinaUsuario(USUARIO,rutinaNueva))
        console.log(document.querySelector("selector-app"))
        crearRelacionEjerciciosRutina(document.querySelector("selector-app"),rutinaNueva)
    })
}

function creadorRutina(){
    const CREARRUTINA = document.createElement("selector-app")
    CREARRUTINA.listaDisponibles=readDatos("ejercicios",localStorage)
    CREARRUTINA.filtro="nombre"
    CREARRUTINA.parametroIdentificador="id_ejercicio"
    return CREARRUTINA;
}
function crearRutina(user){
    const NOMBRERUTINA = document.querySelector("#nombre").value
    const DESCRIPCIONRUTINA = document.querySelector("#descripcion").value
    const DIASRUTINA = document.querySelector("#diasSemana").value
    let rutinas = JSON.parse(recuperarDatos("rutinas",localStorage))
    rutinas=rutinas.map(rutina=>rutina.id_rutina)
    let id_rutina=Math.max(0,... rutinas) + 1
    let fecha=new Date()
    let fechaCreacion = `${fecha.getFullYear()}-${String(fecha.getMonth()+1).padStart(2,"0")}-${String(fecha.getDate()).padStart(2,"0")}`
    let aleatorio = String(Math.floor(Math.random()*10)+1).padStart(2,"0")
    let url=`../imagenes/rutinas/rutina${aleatorio}.jpg`
    let creador = user.id_usuario
    return new Rutina(id_rutina,NOMBRERUTINA,DESCRIPCIONRUTINA,fechaCreacion,DIASRUTINA,url,creador)
}

function crearRelacionRutinaUsuario(user,rutina){
    return {"id_usuario": `${user.id_usuario}`,
            "id_rutina":`${rutina.id_rutina}`}
}

function crearRelacionEjerciciosRutina(documento,rutina){
    let ejerciciosSeleccionados= documento.listaSeleccionados
    let rutinasEjercicio = JSON.parse(recuperarDatos("ejerciciosRutinas",localStorage))
    console.log(rutinasEjercicio)
    rutinasEjercicio=rutinasEjercicio.map(rutina=>rutina.id_rutinaEjercicio)
    let id_rutinaEjercicio=Math.max(0, ...rutinasEjercicio)
    let contador = 1;
    ejerciciosSeleccionados.forEach(ejercicio => {
        crearDato("ejerciciosRutinas",localStorage,{
            "id_rutinaEjercicio":`${id_rutinaEjercicio + contador}`,
            "id_rutina":`${rutina.id_rutina}`,
            "id_ejercicio":`${ejercicio.id_ejercicio}`
        })
        contador ++;
    });
}

