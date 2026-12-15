import { borrarDato, crearDato, readDato } from "../js/crud.js"

export class Usuario {
    constructor(id_usuario) {
        this.id_usuario = id_usuario
    }

    existeRutina(id_rutina) {
        return !!readDato(`rutinasUsuario${this.id_usuario}`, localStorage, "id_rutina", id_rutina)
    }

    añadirRutina(rutina) {
        if(this.existeRutina(rutina.id_rutina)) return false
        return crearDato(`rutinasUsuario${this.id_usuario}`, localStorage, rutina)
    }

    eliminarRutina(id_rutina) {
        if(!this.existeRutina(id_rutina)) return false
        return borrarDato(`rutinasUsuario${this.id_usuario}`, localStorage, "id_rutina", id_rutina)
    }
}