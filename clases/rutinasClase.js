import {borrarDato, crearDato, readDato} from "../js/crud.js"
export class Rutina{
    constructor(id_rutina,nombre,descripcion,fechaCreacion,diasSemana,imagen,creador = null){
        this.id_rutina=id_rutina
        this.nombre=nombre
        this.descripcion=descripcion
        this.fechaCreacion=fechaCreacion
        this.diasSemana=diasSemana
        this.imagen=imagen
        this.creador=creador
    }

    existeEjercicio(id_ejercicio,ejerciciosRutina){
       return ejerciciosRutina.some(rutina=>rutina.id_rutina == this.id_rutina && rutina.id_ejercicio == id_ejercicio)
    }
    añadirEjercicio(ejerciciosRutina,ejercicio){
        if(this.existeEjercicio(ejercicio.id_ejercicio,ejerciciosRutina))return false;
        if(!readDato(`ejerciciosRutina${this.id_rutina}`,localStorage,"id_ejercicio",ejercicio.id_ejercicio)){
            crearDato(`ejerciciosRutina${this.id_rutina}`,localStorage,ejercicio)
            return true
        }
        return false;
    }
    eliminarEjercicio(ejerciciosRutina,ejercicio){
        if(!this.existeEjercicio(ejercicio.id_ejercicio,ejerciciosRutina))return false;
        if(readDato(`ejerciciosRutina${this.id_rutina}`,localStorage,"id_ejercicio",ejercicio.id_ejercicio)){
            borrarDato(`ejerciciosRutina${this.id_rutina}`,localStorage,"id_ejercicio",ejercicio.id_ejercicio)
            return true
        }
        return false;
    }

}