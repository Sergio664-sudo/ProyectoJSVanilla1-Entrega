import {borrarDato, crearDato, modificarDato, readDato} from "../js/crud.js"
class Ejercicio {
    constructor(id_ejercicio,nombre,grupoMuscular,urlVideo,descripcion,imagen,creador=null){
        this.id_ejercicio=id_ejercicio ,
        this.nombre=nombre,
        this.grupoMuscular=grupoMuscular,
        this.urlVideo=urlVideo,
        this.descripcion=descripcion, 
        this.imagen=imagen, 
        this.creador=creador
    }

    crearEjercicio(item){
        if(readDato(item,localStorage,"id_ejercicio",this.id_ejercicio)) return false
        crearDato(item,localStorage,this)
        return true
    }
    modificarEjercicio(item,atributo,value,usuario){
        if(!readDato(item,localStorage,"id_ejercicio",this.id_ejercicio)) return false
        if(usuario.id_usuario!=this.creador) return false
        modificarDato(item,localStorage,"id_ejercicio",this.id_ejercicio,atributo,value)
        return true
    }
    eliminarEjercicio(item,usuario){
        if(!readDato(item,localStorage,"id_ejercicio",this.id_ejercicio)) return false
        if(usuario.id_usuario!=this.creador) return false
        borrarDato(item,localStorage,"id_ejercicio",this.id_ejercicio)
        return true
    }
}