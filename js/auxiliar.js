//FUNCION CARGAR  ARCHIVOS CON OBJETOS JSON
export async function cargarDatosJSON(url) {
    try{
        if(typeof url != "string" || url.trim()==""){
            throw new Error("La url no es una cadena valida.")
        }
        const RESPONSE = await fetch (url)
        if(!RESPONSE.ok){
            throw new Error(`ERROR ${RESPONSE.status}`)
        }
        return await RESPONSE.json()
    }catch(error){
        throw error;
    }
}
//FUNCION QUE DEVUELVE UN COMPONENTE MENU-APP
export function pintarCabecera(lema,navegador,usuario,ruta){
    const CABECERA = document.createElement("menu-app")
    CABECERA.logo="../imagenes/logo.png"
    CABECERA.lema=lema
    CABECERA.navegador=navegador
    CABECERA.usuario=usuario
    CABECERA.mensaje="¡¡¡Empieza tu progreso!!!" 
    CABECERA.index=ruta
    return CABECERA;
}
//FUNCION QUE DEVUELVE UN COMPONENTE FOOTER-APP
export function pintarFooter(lema,redes){
    const FOOTER = document.createElement("footer-app")
    FOOTER.logo="../imagenes/logo.png"
    FOOTER.lema=lema
    FOOTER.redes=redes
    FOOTER.marca="GYM|TRACKER"
    FOOTER.delimitador="|"
    return FOOTER;
}
//FUNCION FILTRAR RUTINAS PARA UN USUARIO
export function filtrar(objeto,lista,filtro){
   return lista.filter(elementoLista=> elementoLista[filtro] === objeto[filtro])
}
//CERRAR SESION Y ELIMINAR EL SESSION STORAGE
export function cerrarSession(){
sessionStorage.removeItem("usuario")
window.location="../htmls/login.html"
}

//VENTANA PARA CERRAR SESION
export function crearDialogo(mensaje, accion) {
    //DIALOG ES UNA VENTANA DE HTML
    const DIALOG = document.createElement("dialog")
    const PARRAFO = document.createElement("p")
    const CONFIRMAR = document.createElement("button")
    const CANCELAR = document.createElement("button")

    PARRAFO.textContent = mensaje
    CONFIRMAR.textContent = "Confirmar"
    CANCELAR.textContent = "Cancelar"

    CONFIRMAR.addEventListener("click", () => {
        DIALOG.close()
        accion()
    })

    CANCELAR.addEventListener("click", () => {
        DIALOG.close()
    })

    DIALOG.addEventListener("close", () => {
        DIALOG.remove()
    })

    DIALOG.append(PARRAFO, CONFIRMAR, CANCELAR)
    document.body.appendChild(DIALOG)
    //BLOQUEA TODA LA PAGINA SOLO SE PUEDE INTERACTUAR CON DIALOG
    DIALOG.showModal()
}

//FUNCION PARA GENERAR EL LEMA
export function generarLema(){
    const LEMAS = ["DESPIERTA · LUCHA · CONQUISTA",	"DISCIPLINA · FUERZA · PROGRESO",
                    "RESISTE · SUPERA · DOMINA" , "DESCANSA · RECUPERA · RENACE"]
    const HORA = new Date().getHours()
    let lema;
    if(HORA<=5){
        lema=LEMAS[0]
    }else if (HORA<=11){
        lema=LEMAS[1]
    }else if (HORA<=17){
        lema=LEMAS[2]
    }else{
        lema=LEMAS[3]
    }
    return lema
}
//GENERAR UNA COOKIE
function generarCookie(elemento,valor,segundosCaducidad){
    document.cookie=`${elemento}=${valor};path=/;max-age=${segundosCaducidad}`
}
//RECUPERAR UNA COOKIE
export function recuperarCookie(nombreCookie){
    const COOKIES = document.cookie.split(";")
    let cookie=COOKIES.find(cookie=>cookie.split("=")[0].trim() == nombreCookie)
    if(!cookie){
        return undefined
    }
    return cookie.split("=")[1]
}
//CALCULAR EL TIEMPO DE LA COOKIE LEMA CON LA QUE PINTARE UN LEMA DETERMINANDO LA HORA QUE SEA
function calcularCaducidadLema(){
    const HORA = new Date()
    let horaRestante
    if(HORA.getHours() <= 5){
        horaRestante = 6 - HORA.getHours()
    }else if(HORA.getHours() <= 11){
        horaRestante = 12 - HORA.getHours()
    }else if(HORA.getHours() <= 17){
        horaRestante = 18 - HORA.getHours()
    }else{
        horaRestante = 24 - HORA.getHours()
    }
    return (horaRestante * 3600) - ((HORA.getMinutes() * 60) + HORA.getSeconds())
}
//GENERA LA COOKIE CON SU LEMA SI AL RECUPERAR LA COOKIE LEMA RECIBE EL VALOR UNDEFINED
export function generarCookieLema(){
    if(recuperarCookie("lema") === undefined){
        generarCookie("lema", generarLema(), calcularCaducidadLema())
    }
}

//GUARDAR DATOS EN LOCAL
export function guardarDatosEnLocal(item,texto){
    localStorage.setItem(item,texto)
}

//RECUPERAR DATOS LOCAL
export function recuperarDatosLocal(item){
    return localStorage.getItem(item) ?? false
}