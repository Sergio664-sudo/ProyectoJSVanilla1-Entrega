//GUARDAR DATOS
export function guardarDatos(item,almacen,elemento){
    almacen.setItem(item,elemento)
}

//RECUPERAR DATOS
export function recuperarDatos(item,almacen){
    return almacen.getItem(item) ?? false
}
//CREATE
export function crearDato(item,almacen,elemento){
   let datos = readDatos(item,almacen)
   if(!datos){
    datos=[]
   }
    datos.push(elemento)
    guardarDatos(item,almacen,JSON.stringify(datos))
    return true;
}
//READ filtro de un elemento
export function readDato(item,almacen,atributoParaFiltro,valorParaFiltro){
    let datos = readDatos(item,almacen)
    if(!datos){
        return false
    }
    let dato = datos.find(datoBuscar=>datoBuscar[atributoParaFiltro] == valorParaFiltro)
    if(!dato){
        return false
    }
    return dato
}
//READ 1 coleccion
export function readDatos(item,almacen){
    let datos = recuperarDatos(item,almacen)
    if(!datos){
        return false;
    }
    if(Array.isArray(datos)){
        return datos
    }
    return JSON.parse(datos)
}

//UPDATE
export function modificarDato(item,almacen,atributoParaFiltro,valorParaFiltro,atributoACambiar,nuevoValor){
    let datos  = readDatos(item,almacen)  
    if(!datos){
        return false;
    }
    let datoACambiar = datos.find(dato=>dato[atributoParaFiltro] == valorParaFiltro)
    if(!datoACambiar){
        return false;
    }
    datoACambiar[atributoACambiar] = nuevoValor
    guardarDatos(item,almacen,JSON.stringify(datos))
    return true
}
//DELETE
export function borrarDato(item,almacen,atributoParaFiltro,valorParaFiltro){
    let datos  = readDatos(item,almacen)  
    if(!datos){
        return false;
    }
    let datoACambiar = datos.findIndex(dato=>dato[atributoParaFiltro] == valorParaFiltro)
    if(datoACambiar==-1){
        return false;
    }
    datos.splice(datoACambiar,1)
    guardarDatos(item,almacen,JSON.stringify(datos))
    return true
}

